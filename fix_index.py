content = open('apps/web/src/pages/index.astro', 'r').read()
# Check if already fixed
if 'import Layout from "../layouts/Layout.astro"' in content and content.count('---') == 2:
    print("Already fixed")
else:
    print("Needs fix - but writing via cat is safer")
