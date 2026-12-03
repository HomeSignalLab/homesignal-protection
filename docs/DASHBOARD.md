# Import Protection into your HA

This is an opt-in Lovelace dashboard. It does not install the Qolsys integration, create alarm entities, or change panel settings. Start with [panel setup](SETUP.md).

## Option A: native cards

1. Copy [native-dashboard.yaml](../examples/native-dashboard.yaml).
2. Replace every `example_*` entity with your own. Remove rows for devices you do not have.
3. In **Settings → Dashboards**, add a new dashboard from scratch. Open it, select **Edit dashboard → ⋮ → Raw configuration editor**, and paste the entire file. Save.

Use a **new dashboard** so you do not replace existing views. This option needs no JS resource or custom card.

## Option B: styled Protection card

1. Download [qolsys-protection-card.js](../www/qolsys-protection-card.js) and place it in `<config>/www/qolsys-protection-card.js`. Create `www` if necessary.
2. In HA's dashboard **Resources** editor (advanced mode may be needed), add:
   - URL: `/local/qolsys-protection-card.js?v=0.1.0`
   - Resource type: **JavaScript Module**
3. Refresh HA/the Companion frontend. Copy [protection-dashboard.yaml](../examples/protection-dashboard.yaml), replace its entity IDs, and paste into a **new** dashboard's raw configuration editor.
4. Alternatively, add a Manual card to an existing view and paste just the `custom:qolsys-protection-card` card object, not the enclosing `title` / `views` configuration.

Each contact accepts `entity`, optional `name`, `kind: door` or `window`, an optional `battery` entity, and an optional `trouble` list of diagnostic binary sensors. `devices` are optional and open the normal HA more-info dialog when tapped. Map only the diagnostics that actually exist; a missing mapped diagnostic intentionally shows **Check sensor**.

The included alarm control is HA's native `alarm-panel` card, with **Arm Home (Stay)** and **Arm Away**. Code validation, action availability and errors come from HA and the integration. A phone's unlocked state is not used as a substitute for an alarm code. Do not share a privileged HA account merely to share the view.

The card inherits HA theme text/background colors and uses a restrained warm accent. You can set a theme CSS variable `qp-brand` if desired. It does not install or change the theme for the rest of HA.

## Option C: generate both dashboards offline

Requires Python 3.10+ on any computer; no additional Python dependencies for generation.

```sh
python tools/build_dashboard.py examples/entities.example.json --output sample-output
```

First copy `examples/entities.example.json` to a private file such as `entities.local.json`, edit that copy with your actual entity IDs, then run:

```sh
python tools/build_dashboard.py entities.local.json --output generated
```

The tool writes `generated/protection-dashboard.yaml` and `generated/native-dashboard.yaml`. Copy one into a new HA dashboard as above. It will not overwrite an existing output file and never connects to HA. `.gitignore` excludes private mappings and generated output.

## Reading the view

- **Open** counts configured contact entities reporting `on`.
- **Check sensors** counts contacts unavailable/unknown or with active/unavailable mapped trouble diagnostics. This is not an arming-ready guarantee.
- **Low batteries** counts configured battery sources reporting low, or numeric percentage at/below 20%. Voltage is displayed as voltage and is not converted into a made-up percentage.
- Unknown telemetry stays unknown. A binary battery flag reporting normal does not establish that its battery is 100%.
- Device rows can include locks and panel diagnostics. The card does not interpret generic device states as proof of whole-system health.

## Remove or update

Remove the card/view and its resource to uninstall this dashboard. Do not delete your Qolsys pairing or integration unless you intend to disconnect it. For an update, replace the JS file, change its `?v=` cache suffix, and refresh each frontend.

## Verification status

State logic and generated YAML are tested offline. An illustrative preview shows the intended layout without a real alarm. Live browser rendering and physical alarm operation on another installation remain unverified. The native alarm card API follows [HA documentation](https://www.home-assistant.io/dashboards/alarm-panel/). Independently verify behavior on your own HA version and panel; this first release is not a blanket hardware certification.
