# Connect a Qolsys panel to Home Assistant

## 1. Confirm the local route is available

Use a panel that supports pairing an IQ Remote and a compatible firmware release. You need legitimate access to its installer settings. Do not reset a provider-managed panel or alter a monitoring agreement to get access; ask the installer if that menu is locked.

Home Assistant can run on a Raspberry Pi, a mini PC, or another supported host. The Pi does not receive the sensors' radio signals itself: **sensors report to the Qolsys panel, then the panel reports to HA**. Sensor frequency/protocol compatibility remains a panel hardware requirement.

For automatic pairing, put HA and the panel on the same reachable subnet. Guest isolation and filtered multicast can prevent discovery. A DHCP reservation makes the panel address stable. There is no reason to forward panel ports to the internet for this setup.

## 2. Install the upstream integration

Open [EHylands/ha-qolsys-panel](https://github.com/EHylands/ha-qolsys-panel) and check its current HA/firmware requirements. In HACS, search for **Qolsys Panel**, install it, and restart HA if requested. If it is not listed, follow HACS's custom-repository instructions using that exact upstream URL and the Integration category.

This guide uses the IQ Remote pairing integration. It is not the older qolsysgw/AppDaemon gateway or the panel's Control4 setup; do not mix their pairing credentials or instructions. No separate Mosquitto broker is needed for this path, even though the integration uses MQTT internally to communicate with the panel.

## 3. Pair locally

1. On the panel, open **Settings → Advanced Settings → Installation → Devices → WI-FI Devices → IQ Remote Devices**. Labels vary by firmware.
2. In HA, open **Settings → Devices & services → Add integration → Qolsys Panel**.
3. Choose **Automatic Panel Discovery and Pairing** and follow its prompts while the panel's IQ Remote pairing page is open.
4. Give the integration a generic name of your choice.

Each household pairs its own client. Never download somebody else's `pki` folder. For an existing signed client certificate, follow upstream's **Use Existing PKI** route instead; routed networks still need the appropriate private connectivity.

## 4. Configure code requirements

Open **Settings → Devices & services → Qolsys Panel → Configure**. Keep **User Code required to Disarm** enabled unless you deliberately choose a different security policy yourself. Do not enable emergency trigger actions just to use this dashboard.

Upstream requires a private `<config>/qolsys_panel/users.conf` for local user-code validation. It is a JSON array mapping existing panel user IDs to their user codes. Create it privately following [upstream's User Codes section](https://github.com/EHylands/ha-qolsys-panel#-user-codes-usersconf), then reload the integration. Do not put codes in a dashboard, screenshot, issue or this repository.

The upstream pairing credential can control the panel; its HA PIN check is an additional integration-side check. Protect the whole HA configuration, backups and paired client files. This dashboard does not implement an independent authentication boundary.

## 5. Identify your entities

In the integration's devices/entities list, find:

| Purpose | Entity domain | Notes |
| --- | --- | --- |
| Partition arming state | `alarm_control_panel` | Choose the intended partition explicitly |
| Door/window contact | `binary_sensor` | Check its actual open/closed state |
| Zone trouble | `binary_sensor` | Unreachable/tamper entities, if exposed |
| Battery | `sensor` or `binary_sensor` | Percentage, voltage, or low-battery flag |
| Optional lock | `lock` | Must be exposed by the panel/integration |
| Panel diagnostics | `binary_sensor` / `sensor` | AC, battery, communication status, etc. |

Entity IDs are generated in each installation. The IDs in this repository are **fictional placeholders**. Disabled diagnostic entities may need enabling in HA before they can be displayed.

## 6. Verify first, then add Protection

While disarmed, open and close a contact and compare the physical panel, HA entity and dashboard. Investigate discrepancies before trusting the UI. Only then import the [Protection view](DASHBOARD.md).

An arm/disarm command affects a real alarm. Arrange an appropriate test window and coordinate with your monitoring provider before testing an armed system. Installation, entity mapping, previewing the card and running this repository's tests do not issue commands.

## Sources

[Upstream installation, pairing, user-code and capability documentation](https://github.com/EHylands/ha-qolsys-panel) · [HACS custom repositories](https://www.hacs.xyz/docs/faq/custom_repositories/) · [HA alarm-panel card](https://www.home-assistant.io/dashboards/alarm-panel/)
