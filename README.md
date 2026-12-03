<p align="center"><img src="docs/banner.svg" alt="HomeSignal Lab — independent home automation" width="900"></p>

<h1 align="center">🛡️ HomeSignal Lab</h1>
<p align="center">A community guide for compatible Qolsys panels and Home Assistant.</p>
<p align="center"><strong>Your panel. Your sensors. One clear view.</strong></p>
<p align="center">⚡ Local connection &nbsp; · &nbsp; 🔐 Native alarm controls &nbsp; · &nbsp; 📱 Phone-friendly design</p>
<p align="center">A practical local-connection guide and a portable Protection dashboard for Home Assistant.</p>
<p align="center"><a href="docs/SETUP.md">Set up the panel</a> · <a href="docs/DASHBOARD.md">Import Protection</a> · <a href="docs/TROUBLESHOOTING.md">Troubleshoot</a> · <a href="https://paypal.me/mjgandhi">Support the project</a></p>

---

> **Independent community project.** Not affiliated with, sponsored by, or endorsed by Qolsys, Johnson Controls, Home Assistant / the Open Home Foundation, or the upstream integration authors. Product names identify compatibility only.

## 🛡️ Protection, without the clutter

| Panel integration | Protection dashboard |
| --- | --- |
| Local arm/disarm and live sensor updates through the upstream Qolsys Panel integration | Compact alarm status, doors/windows, trouble indicators and battery health |
| Existing panel devices such as supported locks, where exposed | A configurable glass-style card, plus a native-card alternative |
| Pairing as an IQ Remote; no external MQTT broker required for this path | Your own entity mapping; no author's home configuration required |

**This is a companion guide and dashboard, not a new Qolsys transport integration.** Install [EHylands/ha-qolsys-panel](https://github.com/EHylands/ha-qolsys-panel) for the panel connection. This project does not replace the alarm panel, its monitoring service, or professional monitoring.

<p align="center">🚪 Wireless sensors → 🛡️ Qolsys panel ↔ 🏠 Home Assistant → 📱 Your Protection view</p>

## 🚀 Start here

**🔌 Connect → 🧩 Map → 📲 Import → ✅ Verify**

1. Read [compatibility and prerequisites](docs/COMPATIBILITY.md).
2. Follow the [panel pairing how-to](docs/SETUP.md). Confirm sensors update before adding the dashboard.
3. [Import Protection](docs/DASHBOARD.md), mapping your own alarm, contacts and optional devices.
4. Check unavailable sensors and battery reporting using the [verification checklist](docs/VERIFICATION.md).

## 👀 Meet your Protection view

<img src="docs/protection-preview.svg" alt="Illustrative Protection layout with alarm controls, contact status and battery health. All labels and values are fictional." width="560">

*Illustration only, using fictional entities and values. Native alarm controls follow your Home Assistant theme; this is not a screenshot of a real home.*

## 📥 Make it yours

| Option | Install | Best for |
| --- | --- | --- |
| [Native dashboard](examples/native-dashboard.yaml) | Replace example entity IDs and paste into a new HA dashboard | No custom frontend resource |
| [Protection dashboard](examples/protection-dashboard.yaml) | Add the included JS resource, then map your entities | Compact, themed openings and battery summaries |
| [Offline mapping tool](tools/build_dashboard.py) | Run locally with your own JSON mapping | Generate both versions without editing many YAML lines |

The custom card delegates arm/disarm to HA's native alarm-panel card. It stores no PIN, connects to no cloud service, and adds no automatic arming or bypass policy. Sensor/device rows open HA's normal details dialog. Battery percentages appear only when the panel actually exposes a numeric `%` reading; binary battery status and voltage retain their real meaning.

## 🧭 What to expect

- Compatibility depends on panel model, firmware, permissions and IQ Remote support. See upstream before buying equipment.
- Newer upstream releases can require newer HA versions. The upstream README checked **2026-12-03** requires **HA 2026.5+**; recheck it when installing.
- Battery percentage is not available for every sensor. A dashboard cannot recover missing hardware telemetry.
- This is local push as reported by the panel, not a guarantee of zero latency or uninterrupted connectivity.
- No emergency dispatch, panic services, PIN-free disarm defaults, automatic bypass, camera feeds, property maps or private installation data are included.
- v0.1.0 is an initial community dashboard release. Automated logic/configuration tests are included; compatibility has not been physically tested on every listed panel.

## 📚 The field guide

[Setup](docs/SETUP.md) · [Dashboard import](docs/DASHBOARD.md) · [Compatibility](docs/COMPATIBILITY.md) · [Troubleshooting](docs/TROUBLESHOOTING.md) · [Verification](docs/VERIFICATION.md) · [Privacy](docs/PRIVACY.md) · [Names & licenses](docs/LEGAL.md)

## 🤝 Built on great community work

Panel connectivity is provided by [Eric Hylands and contributors](https://github.com/EHylands/ha-qolsys-panel), with its own MIT license. Home Assistant supplies native alarm controls. The portable dashboard code here is newly written; it is not a redistribution of an entire Home Pulse theme or a personal production configuration. See [third-party notices](THIRD_PARTY_NOTICES.md).

This project's original code and documentation are MIT licensed. Contributions should use synthetic examples, never real alarm credentials or household exports.

## ☕ Support the project

If this guide saves you time, [you can support its development through PayPal](https://paypal.me/mjgandhi). Donations support HomeSignal Lab’s independent work, not the panel vendor or upstream integration authors. Donations are optional; the guide and code remain free. PayPal displays the recipient's profile information when you visit its payment page.
