package dev.workflow;

import java.util.Arrays;
import java.util.List;
import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties("flow")
record Settings(String repository, String base, String reviewers, int maxAttempts, int timeoutSeconds,
                String jiraReady, String linearReady, String jiraSecret, String linearSecret,
                String customSecret, String githubSecret, String implementerToken,
                String evaluatorToken, String ciToken, String readerToken) {
    Settings {
        if (maxAttempts < 1 || timeoutSeconds < 1) {
            throw new IllegalArgumentException("Attempt and timeout limits must be positive");
        }
        var credentials = List.of(implementerToken, evaluatorToken, ciToken, readerToken,
                jiraSecret, linearSecret, customSecret, githubSecret).stream().filter(s -> !s.isBlank()).toList();
        if (credentials.stream().distinct().count() != credentials.size()) {
            throw new IllegalArgumentException("Use separate credentials for each integration and role");
        }
    }

    boolean reviewerAllowed(String user) {
        return !user.isBlank() && Arrays.stream(reviewers.split(",")).map(String::trim)
                .anyMatch(name -> name.equalsIgnoreCase(user));
    }
}
