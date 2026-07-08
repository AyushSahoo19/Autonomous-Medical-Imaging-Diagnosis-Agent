import re
import os

html_file = 'PS05_Imaging_Diagnosis_Agent_Console.html'
jsx_file = 'console-app/src/ConsolePage.jsx'

with open(html_file, 'r', encoding='utf-8') as f:
    content = f.read()

# Extract the body content (inside <main id="page-console"> and TopBar, Footer)
# We'll just grab the TopBar, Main, and Footer.
body_match = re.search(r'(<!-- ============ TOP BAR ============ -->.*)<footer>', content, re.DOTALL)
if body_match:
    body_html = body_match.group(1)
    
    # Also get footer
    footer_match = re.search(r'(<footer>.*</footer>)', content, re.DOTALL)
    if footer_match:
        body_html += footer_match.group(1)

    # Convert class= to className=
    jsx = re.sub(r'\bclass=', 'className=', body_html)
    
    # Convert style="..." to style={{...}} (simple ones)
    def style_replacer(match):
        style_str = match.group(1)
        styles = []
        for prop in style_str.split(';'):
            if ':' in prop:
                key, val = prop.split(':', 1)
                key = key.strip()
                # CamelCase CSS properties
                key = re.sub(r'-([a-z])', lambda m: m.group(1).upper(), key)
                val = val.strip().replace("'", '"')
                styles.append(f"{key}: '{val}'")
        return f"style={{{{{', '.join(styles)}}}}}"

    jsx = re.sub(r'style="([^"]*)"', style_replacer, jsx)
    
    # Fix self-closing tags without slash if any (img, input, br, hr)
    jsx = re.sub(r'<(img|input|br|hr)([^>]*?)(?<!/)>', r'<\1\2 />', jsx)

    # Remove <!-- comments -->
    jsx = re.sub(r'<!--.*?-->', '', jsx, flags=re.DOTALL)

    # Escape literal braces (except those in style= or similar JSX attributes)
    # A simple way is to replace `{ N3` with `{"{ N3"}` and `N4 }` with `N4 }"}`
    jsx = jsx.replace('{ N3 ‖ N4 }', '{"{ N3 ‖ N4 }"}')
    jsx = jsx.replace('{ 3 ‖ 4 }', '{"{ 3 ‖ 4 }"}')
    jsx = jsx.replace('var pages={', 'var pages={"{"}')
    
    # Wrap in a component
    component = f"""import React, {{ useState }} from 'react';

export default function ConsolePage() {{
  const [activePage, setActivePage] = useState('console');
  
  const toggleAccordion = (e) => {{
    const el = e.currentTarget.parentElement;
    el.classList.toggle('open');
  }};

  return (
    <>
      {jsx}
    </>
  );
}}
"""
    # Fix the toggleAccordion by injecting onClick={{toggleAccordion}} where .phase-head, .ld-head, .sprint-head is
    component = re.sub(r'(className="(?:phase-head|ld-head[^"]*|sprint-head)")', r'\1 onClick={toggleAccordion} tabIndex="0" role="button"', component)

    with open(jsx_file, 'w', encoding='utf-8') as f:
        f.write(component)
    print("Conversion successful.")
else:
    print("Failed to extract body.")
