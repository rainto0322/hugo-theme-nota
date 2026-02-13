<div align="center">

<img src="./static/favicon.png" width="200">

🧙 Nota is a simple yet not simplistic theme by [@Hugo](https://gohugo.io/) .

</div>  

# Catalog
- [live demo](https://rainto.top)
- [Installation](#Installation)
- [Deploy](#Deploy)
- [File Structure](#File-Structure)
- [Shortcodes](#Shortcodes)

# Installation
> nota is a static blog theme that relies on Hugo ,so you need to install Hugo first. → [Install](https://gohugo.io/installation/)

```shell

git clone https://github.com/rainto0322/hugo-theme-nota blog
cd blog

hugo server --bind="0.0.0.0" -p 3000 --minify

```

# Deploy

```bash

hugo build --minify

# also you can use deploy.sh
# open and change your github.io page
sh deploy.sh

```

# File Structure

``` txt
.
├── archetypes
│   └── default.md 
├── assets            // Development css & js
├── layouts
│   ├── _default      // page
│   ├── _markup       // re-rendering
│   ├── _partials     // component
│   └── shortcodes    // {{<shortcodes>}}
├── static            // static files
│   └── favicon.png   // your site icon
├── content           // your article
└── config.toml       // site config file

```


# Shortcodes
## avatar
```md
{{<avatar src="/image/rain.png" >}}
```

## tabs
```md

{{<tabs>}}
{{%tab name="Tab 1"%}}This is tab1 content.{{%/tab%}}
{{%tab name="*Tab 2*"%}}This is tab2 content.{{%/tab%}}
{{%tab name="Tab 3" color="red"%}}This is tab3 content.{{%/tab%}}
{{</tabs>}}

```

# Shortcodes

![home](./static/image/screenshot.png)