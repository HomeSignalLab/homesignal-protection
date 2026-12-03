# Troubleshooting

| Symptom | Check |
| --- | --- |
| Panel is not discovered | Pairing page open, supported firmware, same reachable subnet, multicast/mDNS and HA network-adapter selection. See upstream before changing network rules. |
| Pairing menu is unavailable | Provider/installer permission and model/firmware support. Do not factory reset to work around it. |
| No alarm entity | Integration setup completed; correct partition; HA logs for the integration's errors. |
| Panel says Active, HA says open | Compare an actual open/close cycle while disarmed. Panel labels differ by sensor type. If panel and HA diverge, investigate transport/state mapping; changing a card's label is not a repair. |
| Sensor unavailable | Panel reachability, sensor battery, enrollment, tamper and supervision status. Do not treat unavailable as closed. |
| No battery percentage | The sensor may provide only low/normal or voltage, or the diagnostic may be disabled. Check its real entity attributes; do not fabricate a percentage. |
| Card shows Check sensor | A mapped contact/diagnostic is missing, unavailable, unknown, or reports trouble. Correct the mapping or investigate the device. |
| Custom element does not exist | Exact JS path, Module resource type, frontend refresh and changed cache suffix. Try the native dashboard to separate transport from UI issues. |
| Native alarm controls do not load | Refresh the frontend and use the native dashboard example. Check your HA frontend version and browser console without sharing private contents. |
| Arm request requires bypass | Review open zones at the physical panel. This package does not enable Force Arm or change zone behavior. |
| Code is rejected | Check private `users.conf`, existing panel user IDs, integration code options and reload requirements in upstream documentation. Never post the file. |
| Connection fails after a power outage | Check panel/HA/network power and DHCP address. Use a router reservation rather than guessing a new static address. |

For transport bugs, report to the upstream integration with a redacted description and versions. For this card or generator, report here with a synthetic mapping and expected/actual behavior. Never attach a raw HA backup, PKI directory or configuration export.
