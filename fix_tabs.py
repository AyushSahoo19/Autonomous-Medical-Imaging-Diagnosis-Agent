import re

jsx_file = 'console-app/src/ConsolePage.jsx'

with open(jsx_file, 'r', encoding='utf-8') as f:
    content = f.read()

# Replace the tabs
tabs_old = """    <div className="pagetabs">
      <button className="pagetab active" data-page="console">Console</button>
      <button className="pagetab" data-page="brief">Project Brief</button>
      <button className="pagetab" data-page="roadmap">Roadmap</button>
    </div>"""

tabs_new = """    <div className="pagetabs">
      <button className={`pagetab ${activePage === 'console' ? 'active' : ''}`} onClick={() => setActivePage('console')}>Console</button>
      <button className={`pagetab ${activePage === 'brief' ? 'active' : ''}`} onClick={() => setActivePage('brief')}>Project Brief</button>
      <button className={`pagetab ${activePage === 'roadmap' ? 'active' : ''}`} onClick={() => setActivePage('roadmap')}>Roadmap</button>
    </div>"""

content = content.replace(tabs_old, tabs_new)

# Replace the pages
content = content.replace('<main id="page-console" className="page active">', '<main id="page-console" className={`page ${activePage === \'console\' ? \'active\' : \'\'}`}>')
content = content.replace('<main id="page-brief" className="page">', '<main id="page-brief" className={`page ${activePage === \'brief\' ? \'active\' : \'\'}`}>')
content = content.replace('<main id="page-roadmap" className="page">', '<main id="page-roadmap" className={`page ${activePage === \'roadmap\' ? \'active\' : \'\'}`}>')

with open(jsx_file, 'w', encoding='utf-8') as f:
    f.write(content)

print("Replaced successfully")
