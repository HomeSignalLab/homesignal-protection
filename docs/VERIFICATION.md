# Verification checklist

## Before operating the alarm

- Confirm the intended partition/entity and its physical panel state.
- While disarmed, open/close a test contact. Compare panel, HA and Protection.
- Check at least one normal battery, a genuinely unavailable entity, and any actual trouble state without artificially modifying HA entity states.
- Check a narrow phone screen in light and dark HA themes. Long names must wrap; no status should depend on color alone.
- Confirm code requirements in the integration and private user-code configuration. Never add a code to Lovelace YAML.

Only test real arm/disarm under appropriate supervision and in coordination with monitoring. Do not test police/fire/medical triggers to validate a UI.

## Repository tests

```sh
node --test tests/card.test.mjs
python -m unittest discover -s tests -p "test_*.py"
```

No panel connection, credentials or actuator operations are used. Tests cover percentage/voltage/flag distinctions, unknown states, diagnostics, mapping domains and generated card structure. YAML round-trip validation during development additionally uses PyYAML; the generator itself has no dependency on it.

The published SVG preview is an illustration using fictional states. Browser access to a local development preview was unavailable during release preparation. No actual arm/disarm was performed; independently verify the native controls in your own HA.
