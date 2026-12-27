# Portfolio V2 verification

The comparison uses the uncommitted Desktop site at the start of this pass. Chrome ran headlessly with local file responses and external requests blocked. Network byte counts are uncompressed local response sizes on first homepage load. They exclude fonts, third-party images and server compression. The baseline requested 48,139,311 bytes and the revised page requested 473,256 bytes, about 99% less. Single-run DOMContentLoaded was 1,216 ms and 187 ms respectively. Timings are illustrative, not field data.

| Feature | Original working tree | Updated version | Verification |
|---|---|---|---|
| Default entry | Pro with hidden artwork requests | Pro with deferred WebP art | Chrome screenshots and request counts |
| Projects | Mixed order and category buttons | Featured first, combined filters | Featured and PyTorch intersection passed |
| Case studies, studies, writing | Existing partial V2 router | 9 cases, 3 studies, 4 notes | Direct loads, browser back/forward and unavailable slug passed |
| Interactive demos | Nine native dialogs | Same dialogs with execution labels and case links | All opened and closed. Exercised crop slider, stock select, agent run, receipt, timer, quiz, lunar drop, QA run and frame toggle |
| Arcade | Header overflow and background intro timers | Compact controls and replay | Mode switch, persistence, skip, pause, radio mute control, maximum and cleared stars passed |
| Terminal | History and Tab trap | Completion and keyboard exit | whoami, up arrow, completion and Tab exit passed |
| Contact | Form cleared after mail handoff | Keeps draft | Empty submission validation passed |
| Layout | Clipping and low contrast | Responsive header and light card backgrounds | Checked widths 320, 375, 390, 768, 1024, 1440 and 1920 in Chrome |
| Build | Static Vercel site | Static site with preview server | Six Node tests passed. No compilation required |

Run `node --test`. For the optional interaction suite, make playwright-core available to Node and install Chrome, run `node preview.mjs`, then run `node checks/browser.cjs` in another terminal. Tests use a temporary browser context and block external traffic.

Remaining checks include Firefox, WebKit, physical devices, assistive technology, Lighthouse and field Web Vitals, external links, audio fidelity, PDF print layout, clipboard and real mail delivery. Demo interactions are smoke checks, not validation of model outputs. Only selected cheat codes, terminal commands and mini-previews were exercised. No hosted preview or production deployment was performed. No WCAG conformance claim.
