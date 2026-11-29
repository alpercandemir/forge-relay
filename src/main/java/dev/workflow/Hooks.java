package dev.workflow;

import java.time.Instant;
import java.util.stream.Collectors;
import java.util.stream.StreamSupport;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

@RestController
@RequestMapping("/hooks")
class Hooks {
    private final Settings settings;
    private final ObjectMapper json;
    private final Workflow flow;

    Hooks(Settings settings, ObjectMapper json, Workflow flow) {
        this.settings = settings;
        this.json = json;
        this.flow = flow;
    }

    @PostMapping("/jira")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void jira(@RequestBody byte[] raw, @RequestHeader HttpHeaders headers) {
        Access.signature(settings.jiraSecret(), raw, headers.getFirst("X-Hub-Signature"), "sha256=");
        var body = parse(raw);
        var event = body.path("webhookEvent").asString("");
        if (!event.equals("jira:issue_created") && !event.equals("jira:issue_updated")) return;
        var issue = body.path("issue");
        var fields = issue.path("fields");
        if (!settings.jiraReady().equals(fields.at("/status/name").asString(""))) return;
        flow.start("jira", headers.getFirst("X-Atlassian-Webhook-Identifier"), issue.path("key").asString(""),
                fields.path("summary").asString(""), jiraText(fields.path("description")));
    }

    // Jira Cloud descriptions may be plain text or Atlassian Document Format.
    private static String jiraText(JsonNode node) {
        if (node.isString()) return node.asString();
        if (node.has("text")) return node.path("text").asString("");
        if (node.path("type").asString("").equals("hardBreak")) return "\n";
        var separator = node.path("type").asString("").equals("paragraph") ? "" : "\n";
        return StreamSupport.stream(node.path("content").spliterator(), false)
                .map(Hooks::jiraText).collect(Collectors.joining(separator));
    }

    @PostMapping("/linear")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void linear(@RequestBody byte[] raw, @RequestHeader HttpHeaders headers) {
        Access.signature(settings.linearSecret(), raw, headers.getFirst("Linear-Signature"), "");
        var body = parse(raw);
        long time = body.path("webhookTimestamp").asLong(0);
        long now = Instant.now().toEpochMilli();
        if (time < now - 60000 || time > now + 60000) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Stale Linear delivery");
        }
        String action = body.path("action").asString("");
        if (!body.path("type").asString("").equals("Issue") || !(action.equals("create") || action.equals("update"))) return;
        var data = body.path("data");
        if (!settings.linearReady().equals(data.path("stateId").asString(""))
                && !settings.linearReady().equals(data.at("/state/name").asString(""))) return;
        flow.start("linear", headers.getFirst("Linear-Delivery"), data.path("id").asString(""),
                data.path("title").asString(""), data.path("description").asString(""));
    }

    @PostMapping("/custom")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void custom(@RequestBody byte[] raw, @RequestHeader HttpHeaders headers) {
        Access.signature(settings.customSecret(), raw, headers.getFirst("X-Workflow-Signature"), "sha256=");
        var body = parse(raw);
        if (!body.path("event").asString("").equals("task.ready")) return;
        flow.start("custom", headers.getFirst("X-Delivery-Id"), body.path("key").asString(""),
                body.path("title").asString(""), body.path("requirements").asString(""));
    }

    @PostMapping("/github")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void github(@RequestBody byte[] raw, @RequestHeader HttpHeaders headers) {
        Access.signature(settings.githubSecret(), raw, headers.getFirst("X-Hub-Signature-256"), "sha256=");
        var event = headers.getFirst("X-GitHub-Event");
        if ("pull_request".equals(event) || "pull_request_review".equals(event)) {
            flow.github(event, headers.getFirst("X-GitHub-Delivery"), parse(raw));
        }
    }

    private JsonNode parse(byte[] raw) {
        try {
            var node = json.readTree(raw);
            if (node == null || !node.isObject()) throw Access.bad("Expected a JSON object");
            return node;
        } catch (JacksonException e) {
            throw Access.bad("Malformed JSON");
        }
    }
}
