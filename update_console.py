import re

jsx_file = 'console-app/src/ConsolePage.jsx'

with open(jsx_file, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Add the import
if "import ProgressPage from './ProgressPage';" not in content:
    content = content.replace("import React, { useState } from 'react';", "import React, { useState } from 'react';\nimport ProgressPage from './ProgressPage';")

# 2. Add the tab button
tabs_old = """      <button className={`pagetab ${activePage === 'roadmap' ? 'active' : ''}`} onClick={() => setActivePage('roadmap')}>Roadmap</button>
    </div>"""
tabs_new = """      <button className={`pagetab ${activePage === 'roadmap' ? 'active' : ''}`} onClick={() => setActivePage('roadmap')}>Roadmap</button>
      <button className={`pagetab ${activePage === 'progress' ? 'active' : ''}`} onClick={() => setActivePage('progress')}>Progress & Plan</button>
    </div>"""

content = content.replace(tabs_old, tabs_new)

# 3. Render ProgressPage before the footer
footer_old = "<footer>"
footer_new = "<ProgressPage active={activePage === 'progress'} />\n\n<footer>"

if "<ProgressPage " not in content:
    content = content.replace(footer_old, footer_new)

with open(jsx_file, 'w', encoding='utf-8') as f:
    f.write(content)

print("ConsolePage updated.")
