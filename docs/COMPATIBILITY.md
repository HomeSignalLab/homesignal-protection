# Compatibility

The panel connection comes from [EHylands/ha-qolsys-panel](https://github.com/EHylands/ha-qolsys-panel). Its current documentation lists IQ Panel 2+, IQ Panel 4, IQ 4 Hub, IQ 4 NS, IQ Hub, IQ Panel 5 and IQ Pro where IQ Remote pairing is supported. Some models use the IQ Installer app. Check the upstream matrix and your firmware; this repository has not tested each model.

As reviewed on 2026-12-03, upstream main reports integration version 1.15.1 and requires HA 2026.5 or newer. That is a documentation reference, not a pinned dependency or instruction to upgrade a live alarm blindly. Use an upstream release compatible with your host and follow its release notes.

| Feature | Requirement / limitation |
| --- | --- |
| Arm Stay / Away / Disarm | Supported partition exposed as an HA alarm entity; configured code requirements |
| Live contacts and motion | Zone exposed by the panel to an IQ Remote |
| Battery percentage | Actual numeric telemetry from that sensor/panel combination |
| Low-battery flag | Common alternative to percentage; normal is not 100% |
| Battery voltage | Supported zone telemetry; cannot universally infer percentage |
| Lock/device control | Specific device exposed by upstream; not every Alarm.com device supports every action |
| Internet-free local panel path | HA, panel and LAN must stay available; remote phone access and push delivery have separate dependencies |
| Wired or wireless sensors | Enrolled at the panel; this dashboard does not bridge incompatible radio frequencies |

No Alarm.com subscription is required for the local software connection described here. Existing alarm monitoring/provider requirements are separate and are not cancelled or replaced by HA. HA hardware, electricity, internet access and optional remote-access services may have costs.
