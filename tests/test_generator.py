import importlib.util,json,unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('build_dashboard',ROOT/'tools/build_dashboard.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
class GeneratorTests(unittest.TestCase):
 def test_example_builds_native_and_custom(self):
  c,n=m.build(json.loads((ROOT/'examples/entities.example.json').read_text()));self.assertEqual(c['views'][0]['cards'][0]['type'],'custom:qolsys-protection-card');self.assertEqual(n['views'][0]['cards'][0]['type'],'alarm-panel')
 def test_wrong_alarm_domain(self):
  with self.assertRaises(ValueError):m.build({'alarm':'lock.example'})
 def test_credentials_rejected_in_rows(self):
  with self.assertRaises(ValueError):m.build({'alarm':'alarm_control_panel.example','contacts':[{'entity':'binary_sensor.example','code':'not-a-real-code'}]})
 def test_bad_diagnostic_domain(self):
  with self.assertRaises(ValueError):m.build({'alarm':'alarm_control_panel.example','contacts':[{'entity':'binary_sensor.example','trouble':['switch.example']}]})
 def test_no_services_or_automations(self):
  c,n=m.build({'alarm':'alarm_control_panel.example'});text=json.dumps([c,n]);self.assertNotIn('call-service',text);self.assertNotIn('alarm_disarm',text)
if __name__=='__main__':unittest.main()
