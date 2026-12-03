"""Offline mapping tool. Never connects to HA or a panel. Python 3.10+."""
import argparse
import json
import re
from pathlib import Path

def entity(value, domains):
    if not isinstance(value, str) or not re.fullmatch(r"[a-z_]+\.[a-z0-9_]+", value) or value.split('.')[0] not in domains:
        raise ValueError(f"Expected an entity in {domains}; got {value!r}")
    return value

def build(mapping):
    alarm=entity(mapping.get('alarm'), ['alarm_control_panel'])
    config={'type':'custom:qolsys-protection-card','alarm':alarm}
    native=[{'type':'alarm-panel','entity':alarm,'name':'Alarm controls','states':['arm_home','arm_away']}]
    for group in ('contacts','devices'):
        rows=mapping.get(group, [])
        if not isinstance(rows,list):raise ValueError(f'{group} must be a list')
        config[group]=[]; entities=[]
        for row in rows:
            if not isinstance(row,dict):raise ValueError('Each entity row must be an object')
            if set(row)-{'entity','name','kind','battery','trouble'}:raise ValueError('Unexpected mapping key (no PINs, credentials or actions belong here)')
            domain=['binary_sensor'] if group=='contacts' else ['binary_sensor','sensor','lock','switch']
            e=entity(row.get('entity'),domain);copy=dict(row)
            entities.append({'entity':e,**({'name':row['name']} if 'name' in row else {})})
            if row.get('battery'):entities.append({'entity':entity(row['battery'],['sensor','binary_sensor'])})
            troubles=row.get('trouble',[])
            if not isinstance(troubles,list):raise ValueError('trouble must be a list')
            for t in troubles:entities.append({'entity':entity(t,['binary_sensor'])})
            config[group].append(copy)
        if entities:native.append({'type':'entities','title':'Doors & windows' if group=='contacts' else 'Locks & panel devices','show_header_toggle':False,'entities':entities})
    custom={'title':'Protection','views':[{'title':'Protection','path':'protection','icon':'mdi:shield-home-outline','cards':[config]}]}
    plain={'title':'Protection','views':[{'title':'Protection','path':'protection','icon':'mdi:shield-home-outline','cards':native}]}
    return custom,plain

def yaml(value, indent=0):
    """Emit the small JSON-compatible YAML subset used by Lovelace."""
    pad=' '*indent
    if isinstance(value,dict):
        if not value:return pad+'{}\n'
        return ''.join(pad+str(k)+(':\n'+yaml(v,indent+2) if isinstance(v,(dict,list)) and v else ': '+json.dumps(v,ensure_ascii=False)+'\n') for k,v in value.items())
    if isinstance(value,list):
        if not value:return pad+'[]\n'
        return ''.join(pad+'-\n'+yaml(v,indent+2) if isinstance(v,(dict,list)) else pad+'- '+json.dumps(v,ensure_ascii=False)+'\n' for v in value)
    return pad+json.dumps(value,ensure_ascii=False)+'\n'

def main():
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('mapping',type=Path);parser.add_argument('--output',type=Path,default=Path('generated'));args=parser.parse_args()
    custom,native=build(json.loads(args.mapping.read_text(encoding='utf-8')));args.output.mkdir(parents=True,exist_ok=True)
    for name,data in [('protection-dashboard.yaml',custom),('native-dashboard.yaml',native)]:
        p=args.output/name
        if p.exists():parser.error(f'{p} already exists; choose a new output directory')
    for name,data in [('protection-dashboard.yaml',custom),('native-dashboard.yaml',native)]:(args.output/name).write_text(yaml(data),encoding='utf-8')
    print('Generated two dashboards locally. Nothing was sent to Home Assistant or the panel.')
if __name__=='__main__':main()
