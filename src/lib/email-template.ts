import { Gift } from "./gifts";

export function generateGiftEmailHTML(gift: Gift): string {
  const remaining = 5 - gift.day;
  const footerMessage =
    remaining === 0
      ? "Tomorrow is your special day! Can&rsquo;t wait to celebrate with you! 🎂✨"
      : `${remaining} more surprise${remaining === 1 ? "" : "s"} coming your way...`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Gift ${gift.day} Delivered!</title>
</head>
<body style="margin:0;padding:0;background-color:#0a0208;font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;">

  <!-- Wrapper -->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#0a0208;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;margin:0 auto;">

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#e91e63 0%,#9c27b0 50%,#e91e63 100%);padding:44px 28px 36px;border-radius:24px 24px 0 0;text-align:center;">
              <div style="font-size:56px;line-height:1;margin-bottom:16px;">${gift.emoji}</div>
              <h1 style="color:#ffffff;font-size:26px;font-weight:300;margin:0 0 6px;letter-spacing:2px;">
                Gift ${gift.day} Delivered!
              </h1>
              <p style="color:rgba(255,255,255,0.7);font-size:13px;margin:0;letter-spacing:1px;font-weight:300;">
                ${gift.date}, 2026 &bull; 8:00 PM
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background:linear-gradient(180deg,#1a0515 0%,#0d0117 100%);padding:36px 24px 40px;text-align:center;">

              <p style="color:#f48fb1;font-size:17px;margin:0 0 24px;line-height:1.5;">
                Hey Aaisha! 💕
              </p>

              <!-- Gift Card -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background:rgba(233,30,99,0.08);border:1px solid rgba(233,30,99,0.18);border-radius:16px;padding:24px 20px;">
                    <h2 style="color:#ffffff;font-size:21px;font-weight:600;margin:0 0 10px;">
                      ${gift.name}
                    </h2>
                    <p style="color:#f48fb1;font-size:14px;margin:0;line-height:1.7;font-weight:300;">
                      ${gift.description}
                    </p>
                  </td>
                </tr>
              </table>

              <!-- Status Badge -->
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px auto 0;">
                <tr>
                  <td style="background:rgba(76,175,80,0.15);border:1px solid rgba(76,175,80,0.25);border-radius:24px;padding:8px 20px;">
                    <span style="color:#81c784;font-size:13px;letter-spacing:0.5px;">✓ Successfully Delivered</span>
                  </td>
                </tr>
              </table>

              <!-- Remaining -->
              <p style="color:rgba(244,143,177,0.5);font-size:13px;margin:28px 0 0;line-height:1.7;font-weight:300;">
                ${footerMessage}
              </p>

              <!-- Divider -->
              <div style="margin:28px auto;width:80%;height:1px;background:linear-gradient(90deg,transparent,rgba(233,30,99,0.25),transparent);"></div>

              <!-- Quote -->
              <p style="color:rgba(244,143,177,0.3);font-size:12px;margin:0;font-style:italic;line-height:1.6;">
                &ldquo;Every moment with you is a gift I never want to unwrap too quickly&rdquo; 💫
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#0a0208;padding:20px 24px;border-radius:0 0 24px 24px;text-align:center;border-top:1px solid rgba(233,30,99,0.08);">
              <p style="color:rgba(244,143,177,0.25);font-size:11px;margin:0;letter-spacing:1px;">
                Made with ❤️ just for you
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>

</body>
</html>`;
}
