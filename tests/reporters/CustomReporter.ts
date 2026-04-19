import type {
  FullConfig,
  FullResult,
  Reporter,
  Suite,
  TestCase,
  TestResult,
  TestError
} from '@playwright/test/reporter';

class NotificationReporter implements Reporter {
  private failedTests: Array<{ title: string; error: TestError | undefined; duration: number }> = [];

  onBegin(config: FullConfig, suite: Suite) {
    console.log(`\n🚀 [Custom Reporter] Starting execution of ${suite.allTests().length} tests...\n`);
  }

  onTestEnd(test: TestCase, result: TestResult) {
    // Collect data about failed tests to send to our observability dashboard / slack
    if (result.status === 'failed' || result.status === 'timedOut') {
      this.failedTests.push({
        title: test.title,
        error: result.error,
        duration: result.duration
      });
    }
  }

  onEnd(result: FullResult) {
    console.log(`\n📊 [Custom Reporter] Execution Finished with status: ${result.status.toUpperCase()}`);

    if (this.failedTests.length > 0) {
      console.log('\n🔔 [Custom Reporter] Triggering Mock Slack/Discord Notification Webhook...');
      
      // Constructing a rich payload that would be sent to a webhook
      const payload = {
        blocks: [
          {
            type: "header",
            text: { type: "plain_text", text: "🚨 QualityGate Pipeline Failure 🚨", emoji: true }
          },
          {
            type: "section",
            text: {
              type: "mrkdwn",
              text: `*Pipeline Status:* ${result.status}\n*Failed Tests:* ${this.failedTests.length}\n*Action Required:* Review trace logs to expedite troubleshooting.`
            }
          }
        ],
        attachments: this.failedTests.map(t => ({
          color: "#ff0000",
          title: t.title,
          text: `*Duration:* ${t.duration}ms\n*Error Snapshot:*\n${t.error?.message?.split('\n')[0]}`
        }))
      };

      // Mock sending the webhook (in reality we would use fetch() to send to a URL)
      console.log(JSON.stringify(payload, null, 2));
      console.log('\n✅ [Custom Reporter] Webhook payload successfully "sent" to centralized observability channel.\n');
    } else {
      console.log('\n✅ [Custom Reporter] All tests passed! No alerts triggered.\n');
    }
  }
}

export default NotificationReporter;
