package dev.workflow;

import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
class Workers {
    private final Settings settings;
    private final Workflow flow;

    Workers(Settings settings, Workflow flow) {
        this.settings = settings;
        this.flow = flow;
    }

    @PostMapping("/workers/{role}/claim")
    ResponseEntity<Store.Job> claim(@PathVariable String role, @RequestHeader(value="Authorization", required=false) String auth) {
        authorize(role, auth);
        return flow.claim(role).map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.noContent().build());
    }

    @PostMapping("/workers/{role}/{id}/result")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    void report(@PathVariable String role, @PathVariable String id, @RequestBody Workflow.Result result,
                @RequestHeader(value="Authorization", required=false) String auth) {
        authorize(role, auth);
        flow.report(role, id, result);
    }

    @GetMapping("/runs/{source}/{key}")
    Map<String, Object> run(@PathVariable String source, @PathVariable String key,
                            @RequestHeader(value="Authorization", required=false) String auth) {
        Access.bearer(settings.readerToken(), auth);
        return flow.inspect(source + "/" + key);
    }

    private void authorize(String role, String auth) {
        String configured = switch (role) {
            case "implementer" -> settings.implementerToken();
            case "evaluator" -> settings.evaluatorToken();
            case "ci" -> settings.ciToken();
            default -> throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        };
        Access.bearer(configured, auth);
    }
}
