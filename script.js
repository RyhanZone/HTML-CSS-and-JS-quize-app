// select element start
let html = document.getElementById('right-child-1');
let css = document.getElementById('right-child-2');
let js = document.getElementById('right-child-3');
let scss = document.getElementById('right-child-4');
let parent1 = document.getElementsByClassName('parents1')[0];
let parent2 = document.getElementsByClassName('parents2')[0];
let question = document.getElementById('qution');
let optionA =document.getElementById("option-a"); 
let optionB =document.getElementById("option-b"); 
let optionC =document.getElementById("option-c"); 
let optionD =document.getElementById("option-d"); 
let optionaPARENTS = document.getElementById('section-a');
let optionbPARENTS = document.getElementById('section-b');
let optioncPARENTS = document.getElementById('section-c');
let optiondPARENTS = document.getElementById('section-d');
let header = document.getElementsByClassName('top')[0];
let submitbtn = document.getElementById('qution-sumit-button');
let tenof = document.getElementById('tenof');
let resultbox = document.getElementsByClassName('result-box')[0];
let message = document.querySelector('.result-box h1');
let correctAnwer = document.getElementById('correctAnwer');
let backHomeBtn = document.getElementsByClassName('home-btn')[0];
let topleftlogo = document.getElementsByClassName('top-left')[0];
topleftlogo.style.visibility = 'hidden';
let icon = document.createElement('i');
let heading = document.createElement('h2');
icon.id = 'logo';
heading.id = 'logo-text'
let prograssChild = document.getElementsByClassName('prograss-child')[0];
let togglebtn = document.getElementsByClassName('toggle-parent')[0];
let togglebol = document.getElementsByClassName('toggle-child');
let body = document.body;
// prograssChild.style.width ='0%';
let htmlclickchecker = 0;
let cssclickchecker = 0;
let jsclickchecker = 0;
let sassclickchecker = 0;
let currentquizename = [];
let rendomNumberArray = [];
let count = 0;
let tenofcount = Number(tenof.innerText);
let optionAcount = 0;
let optionBcount = 0;
let optionCcount = 0;
let optionDcount = 0;
let answer = [];
let sombabboAnswer = [];
let result = 0;
let rendomNumber = [];
let rendomObject = [];
let togglecount = 0;


const htmlquize = {
  1: {
  question: "What does HTML stand for?",
  options: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "Hyper Text Marketing Language", "Hyper Tool Multi Language"],
  answer: "Hyper Text Markup Language"
},
2: {
  question: "Which HTML tag is used to define a paragraph?",
  options: ["<br>", "<p>", "<div>", "<span>"],
  answer: "<p>"
},
3: {
  question: "What is the correct HTML element for inserting a line break?",
  options: ["<break>", "<br>", "<lb>", "<newline>"],
  answer: "<br>"
},
4: {
  question: "Which tag is used to make text bold in HTML?",
  options: ["<bold>", "<strong>", "<b>", "<em>"],
  answer: "<b>"
},
5: {
  question: "Which attribute is used in HTML to define inline styles?",
  options: ["style", "class", "font", "css"],
  answer: "style"
},
6: {
  question: "Which of the following is the correct syntax for creating a hyperlink in HTML?",
  options: ["<a link=\"url\">Text</a>", "<a href=\"url\">Text</a>", "<link href=\"url\">Text</link>", "<href=\"url\"><a>Text</a>"],
  answer: "<a href=\"url\">Text</a>"
},
7: {
  question: "What is the correct HTML element for inserting an image?",
  options: ["<pic>", "<image>", "<img>", "<src>"],
  answer: "<img>"
},
8: {
  question: "What tag is used to define an unordered list?",
  options: ["<ol>", "<ul>", "<li>", "<list>"],
  answer: "<ul>"
},
9: {
  question: "Which tag defines a table row in HTML?",
  options: ["<th>", "<td>", "<tr>", "<table>"],
  answer: "<tr>"
},
10: {
  question: "Which tag is used for creating a dropdown list?",
  options: ["<input>", "<select>", "<list>", "<optionbox>"],
  answer: "<select>"
},
11: {
  question: "What does the <title> tag do?",
  options: ["Adds a heading on the page", "Sets the title of the document in the browser tab", "Defines a paragraph title", "Displays bold text"],
  answer: "Sets the title of the document in the browser tab"
},
12: {
  question: "Which tag is used to create a checkbox in HTML?",
  options: ["<input type=\"checkbox\">", "<check>", "<box>", "<checkbox>"],
  answer: "<input type=\"checkbox\">"
},
13: {
  question: "Which tag is used for the largest heading in HTML?",
  options: ["<h6>", "<h1>", "<heading>", "<head>"],
  answer: "<h1>"
},
14: {
  question: "Which of the following is a block-level element?",
  options: ["<span>", "<p>", "<a>", "<img>"],
  answer: "<p>"
},
15: {
  question: "Which HTML attribute specifies an alternate text for an image?",
  options: ["alt", "src", "title", "href"],
  answer: "alt"
},
16: {
  question: "Which tag is used to define a form in HTML?",
  options: ["<input>", "<form>", "<text>", "<fieldset>"],
  answer: "<form>"
},
17: {
  question: "Which input type is used to enter a password in a form?",
  options: ["<input type=\"text\">", "<input type=\"password\">", "<input type=\"secure\">", "<input type=\"hidden\">"],
  answer: "<input type=\"password\">"
},
18: {
  question: "What tag is used to add a comment in HTML?",
  options: ["<!-- This is a comment -->", "// This is a comment", "** This is a comment **", "## This is a comment"],
  answer: "<!-- This is a comment -->"
},
19: {
  question: "Which HTML tag is used to embed a video?",
  options: ["<video>", "<media>", "<mp4>", "<movie>"],
  answer: "<video>"
},
20: {
  question: "Which attribute is used to open a link in a new tab?",
  options: ["open=\"new\"", "target=\"_blank\"", "tab=\"new\"", "window=\"new\""],
  answer: "target=\"_blank\""
},
21: {
  question: "Which HTML tag is used to display a numbered list?",
  options: ["<ul>", "<ol>", "<li>", "<list>"],
  answer: "<ol>"
},
22: {
  question: "What does the 'href' attribute in the <a> tag specify?",
  options: ["Font style", "Image path", "Hyperlink destination", "Form action"],
  answer: "Hyperlink destination"
},
23: {
  question: "Which HTML tag is used to define a footer for a document or section?",
  options: ["<bottom>", "<footer>", "<section>", "<aside>"],
  answer: "<footer>"
},
24: {
  question: "Which tag is used to define a navigation section?",
  options: ["<nav>", "<navigate>", "<menu>", "<section>"],
  answer: "<nav>"
},
25: {
  question: "Which tag is used to group block-elements in HTML?",
  options: ["<span>", "<div>", "<group>", "<section>"],
  answer: "<div>"
},
26: {
  question: "What does the <em> tag do to text?",
  options: ["Bold", "Underlined", "Italic", "Highlighted"],
  answer: "Italic"
},
27: {
  question: "Which tag is used to define a table header?",
  options: ["<td>", "<tr>", "<th>", "<thead>"],
  answer: "<th>"
},
28: {
  question: "What is the correct tag to create a horizontal line?",
  options: ["<line>", "<hr>", "<hl>", "<horizontal>"],
  answer: "<hr>"
},
29: {
  question: "Which attribute is used in <img> to define image size?",
  options: ["height and width", "alt and src", "size and dimension", "scale and fit"],
  answer: "height and width"
},
30: {
  question: "Which tag is used for emphasized text?",
  options: ["<b>", "<i>", "<em>", "<mark>"],
  answer: "<em>"
},
31: {
  question: "Which tag is used to create a drop-down list option?",
  options: ["<select>", "<option>", "<dropdown>", "<list>"],
  answer: "<option>"
},
32: {
  question: "Which HTML tag is used to define a section in a document?",
  options: ["<div>", "<section>", "<part>", "<article>"],
  answer: "<section>"
},
33: {
  question: "Which tag represents self-contained content like a blog post?",
  options: ["<div>", "<span>", "<article>", "<aside>"],
  answer: "<article>"
},
34: {
  question: "Which element is used to play audio files?",
  options: ["<media>", "<audio>", "<sound>", "<mp3>"],
  answer: "<audio>"
},
35: {
  question: "Which attribute disables an input field?",
  options: ["readonly", "disable", "disabled", "off"],
  answer: "disabled"
},
36: {
  question: "Which HTML5 element is used for drawing graphics?",
  options: ["<paint>", "<canvas>", "<draw>", "<svg>"],
  answer: "<canvas>"
},
37: {
  question: "Which tag is used to define a label for an <input> element?",
  options: ["<span>", "<label>", "<input>", "<text>"],
  answer: "<label>"
},
38: {
  question: "Which tag is used to embed external HTML pages?",
  options: ["<embed>", "<iframe>", "<object>", "<include>"],
  answer: "<iframe>"
},
39: {
  question: "What tag is used to create a list item?",
  options: ["<item>", "<li>", "<ul>", "<dl>"],
  answer: "<li>"
},
40: {
  question: "Which tag is used to create an email link?",
  options: ["<a href=\"mail\">", "<a mailto=\"\">", "<mail>", "<link email>"],
  answer: "<a mailto=\"\">"
},
41: {
  question: "What does the 'alt' attribute in the <img> tag provide?",
  options: ["URL of the image", "Image size", "Alternative text", "Image style"],
  answer: "Alternative text"
},
42: {
  question: "Which HTML5 tag is used to define marked or highlighted text?",
  options: ["<highlight>", "<strong>", "<mark>", "<em>"],
  answer: "<mark>"
},
43: {
  question: "Which HTML attribute specifies the path to the image in <img>?",
  options: ["src", "alt", "path", "href"],
  answer: "src"
},
44: {
  question: "Which HTML tag defines the main content of a document?",
  options: ["<body>", "<main>", "<content>", "<section>"],
  answer: "<main>"
},
45: {
  question: "Which tag defines the document type in HTML?",
  options: ["<html>", "<doctype>", "<!DOCTYPE html>", "<document>"],
  answer: "<!DOCTYPE html>"
},
46: {
  question: "What does the 'required' attribute do in form fields?",
  options: ["Highlights the field", "Marks it optional", "Prevents form submission if empty", "Adds a label"],
  answer: "Prevents form submission if empty"
},
47: {
  question: "What is the correct tag to define the head section of an HTML page?",
  options: ["<header>", "<meta>", "<head>", "<title>"],
  answer: "<head>"
},
48: {
  question: "Which tag is used to define a client-side script?",
  options: ["<script>", "<code>", "<js>", "<javascript>"],
  answer: "<script>"
},
49: {
  question: "Which attribute is used to provide tooltips in HTML?",
  options: ["placeholder", "alt", "title", "label"],
  answer: "title"
},
50: {
  question: "Which HTML element is used to create a progress bar?",
  options: ["<loading>", "<progress>", "<bar>", "<gauge>"],
  answer: "<progress>"
},
51: {
  question: "Which tag defines a line break?",
  options: ["<lb>", "<break>", "<br>", "<line>"],
  answer: "<br>"
},
52: {
  question: "Which attribute is used to specify inline CSS?",
  options: ["style", "class", "id", "css"],
  answer: "style"
},
53: {
  question: "Which tag is used to define an unordered list?",
  options: ["<ol>", "<ul>", "<li>", "<list>"],
  answer: "<ul>"
},
54: {
  question: "Which tag is used to insert an image?",
  options: ["<img>", "<image>", "<pic>", "<src>"],
  answer: "<img>"
},
55: {
  question: "What does the <b> tag do?",
  options: ["Italicizes text", "Makes text bold", "Breaks line", "Creates button"],
  answer: "Makes text bold"
},
56: {
  question: "Which tag is used to define a dropdown list?",
  options: ["<input>", "<select>", "<option>", "<list>"],
  answer: "<select>"
},
57: {
  question: "Which HTML tag represents contact information?",
  options: ["<address>", "<info>", "<contact>", "<footer>"],
  answer: "<address>"
},
58: {
  question: "Which HTML tag is used to define metadata?",
  options: ["<meta>", "<data>", "<info>", "<details>"],
  answer: "<meta>"
},
59: {
  question: "Which HTML tag is used to define a clickable button?",
  options: ["<click>", "<btn>", "<button>", "<submit>"],
  answer: "<button>"
},
60: {
  question: "Which tag is used to create a table row?",
  options: ["<td>", "<row>", "<th>", "<tr>"],
  answer: "<tr>"
},
61: {
  question: "Which tag defines the largest heading?",
  options: ["<heading>", "<h6>", "<h1>", "<head>"],
  answer: "<h1>"
},
62: {
  question: "Which HTML tag is used to embed a video?",
  options: ["<media>", "<video>", "<embed>", "<movie>"],
  answer: "<video>"
},
63: {
  question: "Which attribute specifies the URL in a hyperlink?",
  options: ["href", "src", "link", "url"],
  answer: "href"
},
64: {
  question: "Which tag is used to define a definition list?",
  options: ["<list>", "<ol>", "<dl>", "<define>"],
  answer: "<dl>"
},
65: {
  question: "Which element groups related form elements?",
  options: ["<group>", "<fieldset>", "<form>", "<section>"],
  answer: "<fieldset>"
},
66: {
  question: "Which HTML tag defines a caption for a table?",
  options: ["<caption>", "<title>", "<head>", "<th>"],
  answer: "<caption>"
},
67: {
  question: "Which input type hides the actual value entered?",
  options: ["text", "password", "hidden", "secure"],
  answer: "password"
},
68: {
  question: "What does the <strong> tag represent?",
  options: ["Normal text", "Emphasized text", "Important text", "Bold & Italic"],
  answer: "Important text"
},
69: {
  question: "Which element is used to define preformatted text?",
  options: ["<text>", "<pre>", "<code>", "<format>"],
  answer: "<pre>"
},
70: {
  question: "Which tag is used for quotations?",
  options: ["<q>", "<quote>", "<blockquote>", "<ref>"],
  answer: "<q>"
},
71: {
  question: "Which input type creates a checkbox?",
  options: ["check", "checkbox", "option", "tick"],
  answer: "checkbox"
},
72: {
  question: "Which tag defines a short quotation?",
  options: ["<quote>", "<q>", "<blockquote>", "<ref>"],
  answer: "<q>"
},
73: {
  question: "What does the 'checked' attribute do?",
  options: ["Selects an input by default", "Hides checkbox", "Adds border", "Disables option"],
  answer: "Selects an input by default"
},
74: {
  question: "Which tag represents a comment in HTML?",
  options: ["<!-- -->", "//", "#", "/* */"],
  answer: "<!-- -->"
},
75: {
  question: "Which tag is used to create radio buttons?",
  options: ["<input type='radio'>", "<radio>", "<option>", "<select>"],
  answer: "<input type='radio'>"
},
76: {
  question: "Which tag is used to define inline text formatting?",
  options: ["<div>", "<span>", "<p>", "<section>"],
  answer: "<span>"
},
77: {
  question: "What tag is used to define keyboard input?",
  options: ["<kbd>", "<key>", "<input>", "<type>"],
  answer: "<kbd>"
},
78: {
  question: "What tag is used to define computer code?",
  options: ["<code>", "<script>", "<source>", "<input type='code'>"],
  answer: "<code>"
},
79: {
  question: "Which tag defines subscripted text?",
  options: ["<sub>", "<subscript>", "<sup>", "<small>"],
  answer: "<sub>"
},
80: {
  question: "Which tag defines superscripted text?",
  options: ["<sup>", "<upper>", "<sub>", "<top>"],
  answer: "<sup>"
},
81: {
  question: "Which tag is used to define a section in a document?",
  options: ["<section>", "<div>", "<article>", "<header>"],
  answer: "<section>"
},
82: {
  question: "Which tag defines emphasized text?",
  options: ["<strong>", "<em>", "<i>", "<mark>"],
  answer: "<em>"
},
83: {
  question: "What is the purpose of the <nav> tag?",
  options: ["To add images", "To define navigation links", "To create forms", "To display maps"],
  answer: "To define navigation links"
},
84: {
  question: "Which tag is used to embed audio content?",
  options: ["<media>", "<audio>", "<sound>", "<mp3>"],
  answer: "<audio>"
},
85: {
  question: "Which tag defines a table cell?",
  options: ["<tc>", "<cell>", "<td>", "<tr>"],
  answer: "<td>"
},
86: {
  question: "Which HTML element is used for side content?",
  options: ["<aside>", "<sidebar>", "<section>", "<nav>"],
  answer: "<aside>"
},
87: {
  question: "Which tag is used to define a form?",
  options: ["<input>", "<form>", "<field>", "<submit>"],
  answer: "<form>"
},
88: {
  question: "Which HTML attribute specifies the language of the document?",
  options: ["lang", "language", "xml:lang", "dir"],
  answer: "lang"
},
89: {
  question: "Which tag is used for defining client-side scripts?",
  options: ["<script>", "<code>", "<js>", "<javascript>"],
  answer: "<script>"
},
90: {
  question: "What does the <mark> tag do?",
  options: ["Highlights text", "Creates bold text", "Adds underline", "Italicizes text"],
  answer: "Highlights text"
},
91: {
  question: "Which attribute disables an input field?",
  options: ["disabled", "readonly", "disable", "hide"],
  answer: "disabled"
},
92: {
  question: "What does the <progress> tag represent?",
  options: ["Time counter", "Progress bar", "Slider", "Meter"],
  answer: "Progress bar"
},
93: {
  question: "What is the purpose of the <label> tag?",
  options: ["Displays image", "Adds hyperlink", "Defines label for input", "Submits form"],
  answer: "Defines label for input"
},
94: {
  question: "Which tag is used to group headings, paragraphs, etc.?",
  options: ["<div>", "<p>", "<group>", "<body>"],
  answer: "<div>"
},
95: {
  question: "Which HTML tag defines the footer of a document or section?",
  options: ["<bottom>", "<end>", "<footer>", "<foot>"],
  answer: "<footer>"
},
96: {
  question: "Which tag is used to display an abbreviation or acronym?",
  options: ["<abbr>", "<acronym>", "<short>", "<abbrv>"],
  answer: "<abbr>"
},
97: {
  question: "Which input type is used to pick a color?",
  options: ["color", "text", "range", "picker"],
  answer: "color"
},
98: {
  question: "Which tag defines a container for an external app or plug-in?",
  options: ["<object>", "<plugin>", "<embed>", "<iframe>"],
  answer: "<object>"
},
99: {
  question: "What does the <meta charset='UTF-8'> tag define?",
  options: ["Image format", "Font size", "Character encoding", "Video format"],
  answer: "Character encoding"
},
100: {
  question: "Which element defines a scalar measurement within a known range?",
  options: ["<meter>", "<range>", "<scale>", "<progress>"],
  answer: "<meter>"
}

};
// html data end 
// css data start 
const cssquize = {
  1: {
  question: "What does CSS stand for?",
  options: ["Colorful Style Sheets", "Creative Style System", "Cascading Style Sheets", "Computer Style Sheets"],
  answer: "Cascading Style Sheets"
},
2: {
  question: "Which HTML tag is used to link an external CSS file?",
  options: ["<css>", "<style>", "<link>", "<script>"],
  answer: "<link>"
},
3: {
  question: "Which CSS property controls the text size?",
  options: ["font-style", "text-size", "font-size", "text-style"],
  answer: "font-size"
},
4: {
  question: "How do you add a background color in CSS?",
  options: ["background-color", "color", "bgcolor", "background"],
  answer: "background-color"
},
5: {
  question: "Which CSS property makes text bold?",
  options: ["font-style", "font-weight", "text-bold", "bold"],
  answer: "font-weight"
},
6: {
  question: "Which property is used to align text to the center?",
  options: ["align", "text-center", "text-align", "center"],
  answer: "text-align"
},
7: {
  question: "How do you write a CSS comment?",
  options: ["// comment", "# comment", "/* comment */", "<!-- comment -->"],
  answer: "/* comment */"
},
8: {
  question: "Which selector targets all `<p>` elements?",
  options: ["p.all", "p", "#p", ".p"],
  answer: "p"
},
9: {
  question: "What symbol is used for class selectors in CSS?",
  options: ["#", ".", "@", "$"],
  answer: "."
},
10: {
  question: "How do you make a list display horizontally?",
  options: ["display: block", "display: inline", "display: flex", "list-style: horizontal"],
  answer: "display: flex"
},
11: {
  question: "Which property is used to change text color?",
  options: ["color", "text-color", "font-color", "foreground-color"],
  answer: "color"
},
12: {
  question: "Which property sets space inside an element?",
  options: ["margin", "padding", "border", "gap"],
  answer: "padding"
},
13: {
  question: "Which property sets space outside an element?",
  options: ["margin", "padding", "border", "spacing"],
  answer: "margin"
},
14: {
  question: "Which unit is relative to the font size of the element?",
  options: ["px", "em", "%", "vh"],
  answer: "em"
},
15: {
  question: "Which position value keeps an element in place when scrolling?",
  options: ["fixed", "absolute", "relative", "static"],
  answer: "fixed"
},
16: {
  question: "Which CSS property sets the stacking order of elements?",
  options: ["z-index", "order", "stack", "index"],
  answer: "z-index"
},
17: {
  question: "How do you apply a style to all `<h1>` and `<h2>` elements?",
  options: ["h1, h2", "h1 h2", "#h1, #h2", ".h1 .h2"],
  answer: "h1, h2"
},
18: {
  question: "Which value of `display` hides an element but keeps its space?",
  options: ["none", "hidden", "invisible", "block"],
  answer: "hidden"
},
19: {
  question: "Which pseudo-class styles an element when hovered over?",
  options: [":hover", ":click", "::hover", "::active"],
  answer: ":hover"
},
20: {
  question: "How do you set a background image in CSS?",
  options: ["bg-image", "image-src", "background-image", "background-url"],
  answer: "background-image"
},
21: {
  question: "Which property sets the border of an element?",
  options: ["border-style", "border", "outline", "box"],
  answer: "border"
},
22: {
  question: "What is the default position value of HTML elements?",
  options: ["relative", "static", "absolute", "fixed"],
  answer: "static"
},
23: {
  question: "Which property is used to create space between flex items?",
  options: ["gap", "space", "padding", "margin"],
  answer: "gap"
},
24: {
  question: "Which CSS property allows rounded corners?",
  options: ["corner-radius", "radius", "border-radius", "round-border"],
  answer: "border-radius"
},
25: {
  question: "Which property adds shadow to text?",
  options: ["box-shadow", "text-shadow", "font-shadow", "shadow"],
  answer: "text-shadow"
},
26: {
  question: "Which property changes the font of an element?",
  options: ["font-type", "font", "font-family", "text-font"],
  answer: "font-family"
},
27: {
  question: "Which CSS property changes the space between letters?",
  options: ["letter-spacing", "word-spacing", "line-height", "font-spacing"],
  answer: "letter-spacing"
},
28: {
  question: "How do you select all elements inside a div?",
  options: ["div.all", "div *", "#div *", ".div all"],
  answer: "div *"
},
29: {
  question: "What does the `!important` declaration do?",
  options: ["Makes a rule override others", "Adds a comment", "Creates a variable", "Resets styles"],
  answer: "Makes a rule override others"
},
30: {
  question: "Which value of `position` is used to place an element relative to its nearest positioned ancestor?",
  options: ["static", "absolute", "relative", "fixed"],
  answer: "absolute"
},
31: {
  question: "Which CSS unit is based on the width of the viewport?",
  options: ["vw", "vh", "em", "%"],
  answer: "vw"
},
32: {
  question: "What does the `opacity` property do?",
  options: ["Changes size", "Controls blur", "Sets transparency", "Rotates the element"],
  answer: "Sets transparency"
},
33: {
  question: "Which property is used to set the size of an element’s content area?",
  options: ["width", "margin", "padding", "area"],
  answer: "width"
},
34: {
  question: "How do you remove the underline from a link in CSS?",
  options: ["text-decoration: none", "link-style: none", "text-style: remove", "decoration: off"],
  answer: "text-decoration: none"
},
35: {
  question: "Which display value places elements in a row?",
  options: ["block", "inline", "inline-block", "flex"],
  answer: "flex"
},
36: {
  question: "Which property is used to animate transitions smoothly?",
  options: ["animate", "transition", "transform", "motion"],
  answer: "transition"
},
37: {
  question: "What does the `overflow` property control?",
  options: ["Font wrapping", "Element spacing", "Scroll behavior", "Content visibility beyond box"],
  answer: "Content visibility beyond box"
},
38: {
  question: "What is the default display of a `<div>` element?",
  options: ["inline", "block", "flex", "inline-block"],
  answer: "block"
},
39: {
  question: "Which pseudo-class targets the first child element?",
  options: [":first", ":first-child", ":firstElement", ":start"],
  answer: ":first-child"
},
40: {
  question: "Which CSS property aligns content horizontally in a flex container?",
  options: ["align-items", "justify-content", "text-align", "align-content"],
  answer: "justify-content"
},
41: {
  question: "Which CSS rule will select all paragraph tags with class 'info'?",
  options: ["p.info", "#p.info", ".info > p", "info.p"],
  answer: "p.info"
},
42: {
  question: "Which property sets the height of an element?",
  options: ["size", "height", "box-height", "element-height"],
  answer: "height"
},
43: {
  question: "What is the purpose of the `box-sizing` property?",
  options: ["Adjust font size", "Set border width", "Include padding & border in total size", "Fix margins"],
  answer: "Include padding & border in total size"
},
44: {
  question: "What is the use of `:root` pseudo-class?",
  options: ["Targets HTML", "Defines global CSS variables", "Overrides all selectors", "Applies to body only"],
  answer: "Defines global CSS variables"
},
45: {
  question: "Which property helps change the order of flex items?",
  options: ["order", "flex-index", "position", "sequence"],
  answer: "order"
},
46: {
  question: "Which property changes an element’s orientation?",
  options: ["position", "transform", "transition", "skew"],
  answer: "transform"
},
47: {
  question: "Which property changes the alignment of items vertically in a flex container?",
  options: ["justify-content", "align-items", "text-align", "flex-position"],
  answer: "align-items"
},
48: {
  question: "How can you make a website responsive?",
  options: ["Use more JavaScript", "Add large fonts", "Use media queries", "Add big images"],
  answer: "Use media queries"
},
49: {
  question: "Which CSS rule selects all elements with an attribute?",
  options: ["[*]", "[@]", "[attr]", "attribute(*)"],
  answer: "[attr]"
},
50: {
  question: "What does `display: none` do?",
  options: ["Hides the element and its space", "Makes text invisible", "Reduces opacity", "Disables hover"],
  answer: "Hides the element and its space"
},
51: {
  question: "Which CSS property is used to make an element float left or right?",
  options: ["float", "align", "position", "side"],
  answer: "float"
},
52: {
  question: "How do you make text italic using CSS?",
  options: ["font-style: italic", "font-type: italic", "style: italic", "text-style: italic"],
  answer: "font-style: italic"
},
53: {
  question: "Which of these is NOT a valid position value?",
  options: ["relative", "static", "center", "fixed"],
  answer: "center"
},
54: {
  question: "Which CSS selector targets only `<a>` tags with hover state?",
  options: ["a", "a:hover", ".a:hover", "link:hover"],
  answer: "a:hover"
},
55: {
  question: "Which keyword is used to inherit a CSS property from parent?",
  options: ["inherit", "default", "parent", "copy"],
  answer: "inherit"
},
56: {
  question: "Which selector is used for selecting all elements of a specific type?",
  options: ["Type selector", "Universal selector", "Class selector", "ID selector"],
  answer: "Type selector"
},
57: {
  question: "Which property is used to control the space between lines of text?",
  options: ["letter-spacing", "text-spacing", "line-height", "spacing"],
  answer: "line-height"
},
58: {
  question: "What does the `cursor` property control?",
  options: ["Text speed", "Mouse pointer", "Scroll behavior", "Zoom level"],
  answer: "Mouse pointer"
},
59: {
  question: "Which property applies shadow to the whole box?",
  options: ["box-shadow", "shadow", "outline", "text-shadow"],
  answer: "box-shadow"
},
60: {
  question: "Which property allows an element to appear above others?",
  options: ["z-index", "layer", "stack", "priority"],
  answer: "z-index"
},
61: {
  question: "What does the `visibility: hidden` property do?",
  options: ["Removes element completely", "Hides element but keeps space", "Reduces opacity", "Disables element"],
  answer: "Hides element but keeps space"
},
62: {
  question: "What is the purpose of the `clip-path` property?",
  options: ["Set border style", "Clip the element shape", "Apply shadow", "Animate element"],
  answer: "Clip the element shape"
},
63: {
  question: "Which unit is relative to the parent element’s font size?",
  options: ["px", "em", "%", "vh"],
  answer: "em"
},
64: {
  question: "Which selector selects elements with a specific class?",
  options: [".classname", "#classname", "classname", "/classname"],
  answer: ".classname"
},
65: {
  question: "What is the correct syntax to apply a style to all `<h1>` elements?",
  options: ["h1 {}", ".h1 {}", "#h1 {}", "*h1 {}"],
  answer: "h1 {}"
},
66: {
  question: "How can you apply multiple classes to an element in CSS?",
  options: ["Separate with space", "Use + sign", "Use commas", "Use *"],
  answer: "Separate with space"
},
67: {
  question: "What is the stacking order of positioned elements controlled by?",
  options: ["position", "z-index", "order", "display"],
  answer: "z-index"
},
68: {
  question: "What does `cursor: pointer` do?",
  options: ["Changes color", "Changes size", "Changes cursor to hand", "Adds hover effect"],
  answer: "Changes cursor to hand"
},
69: {
  question: "Which property sets spacing between table cells?",
  options: ["cell-spacing", "border-spacing", "padding", "gap"],
  answer: "border-spacing"
},
70: {
  question: "What is the default value of the `flex-direction` property?",
  options: ["row", "column", "inherit", "none"],
  answer: "row"
},
71: {
  question: "Which property is used to control the direction of text?",
  options: ["text-orientation", "writing-mode", "direction", "text-align"],
  answer: "direction"
},
72: {
  question: "What is the purpose of `calc()` in CSS?",
  options: ["Make calculation in JS", "Add color value", "Perform calculations in CSS", "Set animations"],
  answer: "Perform calculations in CSS"
},
73: {
  question: "What does `min-width` do?",
  options: ["Sets exact width", "Sets minimum possible width", "Sets border width", "Sets font width"],
  answer: "Sets minimum possible width"
},
74: {
  question: "Which property defines the style of a list item marker?",
  options: ["marker", "list-type", "list-style-type", "bullet-type"],
  answer: "list-style-type"
},
75: {
  question: "What is the use of `white-space: nowrap`?",
  options: ["Keeps text on one line", "Wraps text", "Adds spacing", "Trims spaces"],
  answer: "Keeps text on one line"
},
76: {
  question: "What does `max-height` limit?",
  options: ["Text height", "Full element height", "Maximum content height", "Line height"],
  answer: "Maximum content height"
},
77: {
  question: "How do you make an element circular?",
  options: ["border: round", "shape: circle", "border-radius: 50%", "round: true"],
  answer: "border-radius: 50%"
},
78: {
  question: "Which property makes elements stack horizontally in a flexbox?",
  options: ["display: flex", "display: inline", "display: block", "position: flex"],
  answer: "display: flex"
},
79: {
  question: "Which property sets spacing between lines in a paragraph?",
  options: ["letter-spacing", "line-height", "margin", "padding"],
  answer: "line-height"
},
80: {
  question: "Which keyword is used to apply style only if no other style is applied?",
  options: ["initial", "default", "inherit", "unset"],
  answer: "initial"
},
81: {
  question: "Which CSS selector matches an element on hover?",
  options: ["hover", ":hover", "onhover", ".hover"],
  answer: ":hover"
},
82: {
  question: "Which pseudo-class targets disabled input fields?",
  options: [":disabled", ":readonly", "::disabled", ":off"],
  answer: ":disabled"
},
83: {
  question: "What’s the use of `transform: rotate(45deg)`?",
  options: ["Rotate box shadow", "Rotates element 45 degrees", "Moves element up", "Skews element"],
  answer: "Rotates element 45 degrees"
},
84: {
  question: "Which CSS function sets the transparency of a color?",
  options: ["rgba()", "rgb()", "hsl()", "opacity()"],
  answer: "rgba()"
},
85: {
  question: "What is the default value of `box-sizing`?",
  options: ["border-box", "content-box", "padding-box", "auto-box"],
  answer: "content-box"
},
86: {
  question: "What is the use of `object-fit: cover` in images?",
  options: ["Stretches image", "Cuts image", "Fits image without distortion", "Zooms image"],
  answer: "Fits image without distortion"
},
87: {
  question: "Which property defines spacing inside the element?",
  options: ["margin", "padding", "gap", "border"],
  answer: "padding"
},
88: {
  question: "Which property is used to underline text?",
  options: ["text-decoration", "text-line", "font-style", "line"],
  answer: "text-decoration"
},
89: {
  question: "How to change bullet style of a list to square?",
  options: ["list-style-type: square", "bullet: square", "marker: square", "list: square"],
  answer: "list-style-type: square"
},
90: {
  question: "Which of the following is a combinator selector?",
  options: ["div + p", "div.class", "div#id", "*"],
  answer: "div + p"
},
91: {
  question: "Which shorthand property sets margin in all directions?",
  options: ["spacing", "box", "margin", "padding"],
  answer: "margin"
},
92: {
  question: "Which CSS feature allows you to create variables?",
  options: ["--variable", "set()", "define", "var()"],
  answer: "var()"
},
93: {
  question: "Which property changes background image position?",
  options: ["background-position", "image-position", "background-align", "img-align"],
  answer: "background-position"
},
94: {
  question: "Which CSS module helps in grid-based layout?",
  options: ["Flexbox", "Box model", "Grid", "Block layout"],
  answer: "Grid"
},
95: {
  question: "Which property helps in adding space around elements outside their border?",
  options: ["padding", "spacing", "margin", "gap"],
  answer: "margin"
},
96: {
  question: "What does `text-transform: uppercase` do?",
  options: ["Lowercase letters", "Capitalize words", "Make text bold", "Converts text to uppercase"],
  answer: "Converts text to uppercase"
},
97: {
  question: "Which tag is used to link a CSS file?",
  options: ["<style>", "<link>", "<css>", "<script>"],
  answer: "<link>"
},
98: {
  question: "Which property is used to control background image repetition?",
  options: ["background-repeat", "image-repeat", "bg-repeat", "repeat"],
  answer: "background-repeat"
},
99: {
  question: "How to center an element using flexbox?",
  options: ["justify-content: center; align-items: center", "margin: auto", "position: center", "display: center"],
  answer: "justify-content: center; align-items: center"
},
100: {
  question: "Which selector targets only the last child of an element?",
  options: [":last", ":last-child", ":final-child", ":last-element"],
  answer: ":last-child"
}


};
// css data end 
// js data start 
const jsquize = {
1: {
  question: "What is the correct syntax to print something in the console?",
  options: ["console.print()", "log.console()", "console.log()", "print.console()"],
  answer: "console.log()"
},
2: {
  question: "Which of the following is a JavaScript data type?",
  options: ["String", "Table", "Character", "Float"],
  answer: "String"
},
3: {
  question: "How do you declare a variable in JavaScript?",
  options: ["var name;", "int name;", "let = name;", "declare name;"],
  answer: "var name;"
},
4: {
  question: "Which keyword is used to declare a constant variable?",
  options: ["var", "let", "const", "static"],
  answer: "const"
},
5: {
  question: "What symbol is used for single-line comments in JavaScript?",
  options: ["//", "/*", "#", "<!--"],
  answer: "//"
},
6: {
  question: "Which method is used to convert a string to a number?",
  options: ["parseNumber()", "toNumber()", "Number()", "int()"],
  answer: "Number()"
},
7: {
  question: "What does `typeof` return for an array?",
  options: ["array", "object", "list", "array[]"],
  answer: "object"
},
8: {
  question: "Which operator is used for strict equality?",
  options: ["==", "=", "===", "!="],
  answer: "==="
},
9: {
  question: "What is the output of `Boolean(0)`?",
  options: ["true", "false", "0", "undefined"],
  answer: "false"
},
10: {
  question: "How do you write an if statement in JavaScript?",
  options: ["if x > 10 then", "if (x > 10)", "if x > 10", "if: x > 10"],
  answer: "if (x > 10)"
},
11: {
  question: "Which loop will run at least once even if the condition is false?",
  options: ["for", "while", "do...while", "loop"],
  answer: "do...while"
},
12: {
  question: "Which method adds an element to the end of an array?",
  options: ["push()", "pop()", "shift()", "unshift()"],
  answer: "push()"
},
13: {
  question: "Which method removes the last element from an array?",
  options: ["shift()", "pop()", "splice()", "remove()"],
  answer: "pop()"
},
14: {
  question: "What is the result of '5' + 2 in JavaScript?",
  options: ["7", "52", "NaN", "undefined"],
  answer: "52"
},
15: {
  question: "What is the result of '5' - 2?",
  options: ["3", "52", "NaN", "undefined"],
  answer: "3"
},
16: {
  question: "Which of the following is a function declaration?",
  options: ["function = myFunc(){}", "function myFunc(){}", "func myFunc(){}", "def myFunc(){}"],
  answer: "function myFunc(){}"
},
17: {
  question: "What will `typeof null` return?",
  options: ["null", "object", "undefined", "false"],
  answer: "object"
},
18: {
  question: "Which object represents the browser window?",
  options: ["document", "navigator", "window", "screen"],
  answer: "window"
},
19: {
  question: "How do you get a random number between 0 and 1?",
  options: ["Math.floor()", "Math.random()", "Math.round()", "Math.abs()"],
  answer: "Math.random()"
},
20: {
  question: "Which keyword is used to return a value from a function?",
  options: ["get", "output", "return", "back"],
  answer: "return"
},
21: {
  question: "What does NaN stand for?",
  options: ["No assigned Number", "Not a Null", "Not a Number", "Null and Nothing"],
  answer: "Not a Number"
},
22: {
  question: "Which operator is used to assign a value?",
  options: ["==", "===", "=", ":"],
  answer: "="
},
23: {
  question: "Which method converts a number to a string?",
  options: ["toString()", "parseInt()", "stringify()", "convert()"],
  answer: "toString()"
},
24: {
  question: "Which object is used for date and time in JavaScript?",
  options: ["Clock", "Time", "Date", "Timer"],
  answer: "Date"
},
25: {
  question: "How do you call a function named `greet`?",
  options: ["call greet()", "greet", "greet()", "function greet"],
  answer: "greet()"
},
26: {
  question: "What is an array in JavaScript?",
  options: ["A data type", "A function", "A collection of values", "A boolean value"],
  answer: "A collection of values"
},
27: {
  question: "How do you check the length of an array?",
  options: ["array.length()", "array.size", "array.count", "array.length"],
  answer: "array.length"
},
28: {
  question: "What does `JSON` stand for?",
  options: ["JavaScript Oriented Notation", "Java Serialized Object Notation", "JavaScript Object Notation", "Joined Syntax Object Naming"],
  answer: "JavaScript Object Notation"
},
29: {
  question: "What will `alert(typeof undefined)` show?",
  options: ["undefined", "null", "object", "error"],
  answer: "undefined"
},
30: {
  question: "What does the `isNaN()` function check?",
  options: ["Is value null", "Is value a string", "Is value not a number", "Is value a number"],
  answer: "Is value not a number"
},
31: {
  question: "What will be the output of: typeof NaN?",
  options: ["number", "NaN", "undefined", "object"],
  answer: "number"
},
32: {
  question: "Which method removes the first item of an array?",
  options: ["pop()", "push()", "shift()", "unshift()"],
  answer: "shift()"
},
33: {
  question: "What does `===` compare in JavaScript?",
  options: ["Only values", "Only types", "Values and types", "None"],
  answer: "Values and types"
},
34: {
  question: "Which built-in method returns the character at a specified index?",
  options: ["charAt()", "getChar()", "characterAt()", "indexChar()"],
  answer: "charAt()"
},
35: {
  question: "What is the default value of uninitialized variables?",
  options: ["null", "NaN", "undefined", "0"],
  answer: "undefined"
},
36: {
  question: "What is the purpose of the `break` statement?",
  options: ["Exit loop", "Pause loop", "Restart loop", "Continue loop"],
  answer: "Exit loop"
},
37: {
  question: "What is the purpose of the `continue` statement?",
  options: ["Exit loop", "Skip iteration", "Repeat loop", "Pause loop"],
  answer: "Skip iteration"
},
38: {
  question: "Which symbol is used to spread elements in JavaScript?",
  options: ["...", "**", "??", "&&"],
  answer: "..."
},
39: {
  question: "What is the output of `typeof function() {}`?",
  options: ["object", "function", "undefined", "method"],
  answer: "function"
},
40: {
  question: "Which keyword defines a class in JavaScript?",
  options: ["object", "function", "class", "define"],
  answer: "class"
},
41: {
  question: "Which operator is used for exponentiation?",
  options: ["^", "**", "^^", "//"],
  answer: "**"
},
42: {
  question: "What is a promise in JavaScript?",
  options: ["A variable", "An object for async", "A condition", "A function"],
  answer: "An object for async"
},
43: {
  question: "Which method is used to parse JSON?",
  options: ["JSON.convert()", "JSON.parse()", "parse.JSON()", "JSON.stringify()"],
  answer: "JSON.parse()"
},
44: {
  question: "Which method is used to convert an object to JSON?",
  options: ["JSON.convert()", "object.stringify()", "JSON.stringify()", "toJSON()"],
  answer: "JSON.stringify()"
},
45: {
  question: "How do you declare an arrow function?",
  options: ["function => ()", "() => {}", "(=>) {}", "() -> {}"],
  answer: "() => {}"
},
46: {
  question: "Which function delays execution of code?",
  options: ["delay()", "pause()", "setTimeout()", "wait()"],
  answer: "setTimeout()"
},
47: {
  question: "Which function repeats code at intervals?",
  options: ["setTimeout()", "setInterval()", "repeat()", "loopEvery()"],
  answer: "setInterval()"
},
48: {
  question: "How to check if a variable is an array?",
  options: ["isArray()", "Array.isArray()", "typeof array", "array.check()"],
  answer: "Array.isArray()"
},
49: {
  question: "What does `localStorage` store?",
  options: ["Temporary data", "Session data", "Permanent key-value data", "Cookies"],
  answer: "Permanent key-value data"
},
50: {
  question: "What is closure in JavaScript?",
  options: ["A type of loop", "Function inside loop", "Function with preserved scope", "A class method"],
  answer: "Function with preserved scope"
},
51: {
  question: "Which method joins array elements into a string?",
  options: ["concat()", "join()", "merge()", "append()"],
  answer: "join()"
},
52: {
  question: "What will '2' * 3 return?",
  options: ["6", "23", "NaN", "undefined"],
  answer: "6"
},
53: {
  question: "What is the global object in browsers?",
  options: ["document", "window", "global", "this"],
  answer: "window"
},
54: {
  question: "How do you declare a variable that can change?",
  options: ["let", "const", "var", "static"],
  answer: "let"
},
55: {
  question: "Which of the following is not a loop in JavaScript?",
  options: ["for", "foreach", "do...while", "while"],
  answer: "foreach"
},
56: {
  question: "What will typeof [] return?",
  options: ["object", "array", "list", "undefined"],
  answer: "object"
},
57: {
  question: "How do you create a new object?",
  options: ["var obj = [];", "var obj = {};", "var obj = ();", "var obj = new array();"],
  answer: "var obj = {};"
},
58: {
  question: "Which method is used to add elements to the beginning of an array?",
  options: ["push()", "pop()", "unshift()", "shift()"],
  answer: "unshift()"
},
59: {
  question: "Which keyword is used for error handling?",
  options: ["catch", "try", "throw", "All of them"],
  answer: "All of them"
},
60: {
  question: "What does `event.preventDefault()` do?",
  options: ["Prevents default browser behavior", "Stops code", "Clears event", "Reloads page"],
  answer: "Prevents default browser behavior"
},
61: {
  question: "Which event occurs when input loses focus?",
  options: ["onblur", "onchange", "onfocus", "oninput"],
  answer: "onblur"
},
62: {
  question: "What does `document.querySelector()` do?",
  options: ["Selects by ID", "Selects by tag", "Selects first matching element", "Selects all"],
  answer: "Selects first matching element"
},
63: {
  question: "What does `this` refer to in a method?",
  options: ["Window", "Function", "Object it belongs to", "Global object"],
  answer: "Object it belongs to"
},
64: {
  question: "Which function can be used to convert string to integer?",
  options: ["Number()", "parseInt()", "parseFloat()", "Math.floor()"],
  answer: "parseInt()"
},
65: {
  question: "Which is a falsy value in JavaScript?",
  options: ["0", "1", "[]", "{}"],
  answer: "0"
},
66: {
  question: "Which of the following is not a primitive type?",
  options: ["string", "number", "object", "boolean"],
  answer: "object"
},
67: {
  question: "Which one is a loop control statement?",
  options: ["if", "switch", "continue", "function"],
  answer: "continue"
},
68: {
  question: "Which of the following checks if a key exists in an object?",
  options: ["object.has()", "object.exists()", "key in object", "object.contains()"],
  answer: "key in object"
},
69: {
  question: "What does `Object.keys(obj)` return?",
  options: ["Values of object", "Keys of object", "Entries of object", "Size of object"],
  answer: "Keys of object"
},
70: {
  question: "What does DOM stand for?",
  options: ["Document Object Model", "Data Object Method", "Display Output Method", "Digital Object Map"],
  answer: "Document Object Model"
},
71: {
  question: "Which operator returns true if the two values are not equal?",
  options: ["!=", "!==", "==", "==="],
  answer: "!="
},
72: {
  question: "What will the expression `true + false` return?",
  options: ["truefalse", "1", "true", "NaN"],
  answer: "1"
},
73: {
  question: "Which function checks if a number is finite?",
  options: ["Number.isFinite()", "isNaN()", "Number()", "parseFloat()"],
  answer: "Number.isFinite()"
},
74: {
  question: "What will be the result of `[] == false`?",
  options: ["true", "false", "undefined", "NaN"],
  answer: "true"
},
75: {
  question: "Which of these is a JavaScript framework?",
  options: ["Laravel", "React", "Django", "Rails"],
  answer: "React"
},
76: {
  question: "How do you stop an interval in JavaScript?",
  options: ["stopInterval()", "clearInterval()", "pauseInterval()", "endInterval()"],
  answer: "clearInterval()"
},
77: {
  question: "Which statement checks for both value and type?",
  options: ["==", "=", "===", "!="],
  answer: "==="
},
78: {
  question: "What does `map()` return?",
  options: ["A new array", "Same array", "String", "Object"],
  answer: "A new array"
},
79: {
  question: "Which keyword is used to create a constant in JavaScript?",
  options: ["var", "let", "const", "static"],
  answer: "const"
},
80: {
  question: "What is the output of `typeof null`?",
  options: ["null", "undefined", "object", "false"],
  answer: "object"
},
81: {
  question: "How do you check if a string includes another string?",
  options: ["string.has()", "string.includes()", "string.in()", "string.contains()"],
  answer: "string.includes()"
},
82: {
  question: "Which method is used to remove the last element of an array?",
  options: ["pop()", "shift()", "splice()", "remove()"],
  answer: "pop()"
},
83: {
  question: "What will `10 + '5'` return?",
  options: ["15", "105", "NaN", "Error"],
  answer: "105"
},
84: {
  question: "What keyword is used to handle exceptions?",
  options: ["try", "catch", "throw", "All of the above"],
  answer: "All of the above"
},
85: {
  question: "Which one is an Immediately Invoked Function Expression?",
  options: ["function() {}", "(function() {})()", "function()(){}", "() function {}"],
  answer: "(function() {})()"
},
86: {
  question: "Which of the following is a ternary operator?",
  options: ["?:", "??", "&&", "||"],
  answer: "?:"
},
87: {
  question: "How do you round down a number in JS?",
  options: ["Math.round()", "Math.ceil()", "Math.floor()", "Math.decimal()"],
  answer: "Math.floor()"
},
88: {
  question: "What does `isNaN('hello')` return?",
  options: ["true", "false", "error", "undefined"],
  answer: "true"
},
89: {
  question: "What is the result of `[1, 2, 3].length`?",
  options: ["2", "3", "4", "undefined"],
  answer: "3"
},
90: {
  question: "Which loop guarantees at least one execution?",
  options: ["for", "while", "do...while", "foreach"],
  answer: "do...while"
},
91: {
  question: "Which keyword declares a block-scoped variable?",
  options: ["var", "let", "const", "Both let and const"],
  answer: "Both let and const"
},
92: {
  question: "What does `event.target` refer to?",
  options: ["The clicked element", "The function", "The whole page", "Parent element"],
  answer: "The clicked element"
},
93: {
  question: "What is the output of `2 ** 3`?",
  options: ["6", "9", "8", "5"],
  answer: "8"
},
94: {
  question: "Which keyword is used to export a module?",
  options: ["export", "include", "require", "import"],
  answer: "export"
},
95: {
  question: "What does `parseFloat('5.25px')` return?",
  options: ["5", "5.25", "NaN", "px"],
  answer: "5.25"
},
96: {
  question: "What is the use of `Array.prototype.reduce()`?",
  options: ["Reduce array size", "Calculate total", "Remove values", "Split array"],
  answer: "Calculate total"
},
97: {
  question: "Which of the following is a JavaScript runtime?",
  options: ["React", "Node.js", "Vue", "PHP"],
  answer: "Node.js"
},
98: {
  question: "Which event is fired when a form is submitted?",
  options: ["onsubmit", "onchange", "onclick", "onload"],
  answer: "onsubmit"
},
99: {
  question: "Which operator returns the first non-null value?",
  options: ["||", "&&", "??", "!=="],
  answer: "??"
},
100: {
  question: "Which function converts a string to lowercase?",
  options: ["toLower()", "lowerCase()", "toLowerCase()", "string.lower()"],
  answer: "toLowerCase()"
}
};
// js data end 
// scss data start 
const sassquize = {
  1: {
  question: "What does SASS stand for?",
  options: ["Syntactically Awesome Style Sheets", "Super Advanced Style Sheets", "Simple Style Sheets", "Sassy Style Sheets"],
  answer: "Syntactically Awesome Style Sheets"
},
2: {
  question: "Which file extension is used for SASS files?",
  options: [".sass", ".scss", ".css", ".js"],
  answer: ".scss"
},
3: {
  question: "What is the main difference between `.sass` and `.scss`?",
  options: [".sass uses indentation, .scss uses braces", "Both are same", ".sass is JavaScript, .scss is CSS", "No difference"],
  answer: ".sass uses indentation, .scss uses braces"
},
4: {
  question: "How do you declare a variable in SASS?",
  options: ["$variable: value;", "@variable: value;", "var variable = value;", "%variable: value;"],
  answer: "$variable: value;"
},
5: {
  question: "Which symbol is used for mixins in SASS?",
  options: ["@", "#", "$", "&"],
  answer: "@"
},
6: {
  question: "How do you include a mixin in SASS?",
  options: ["@include mixinName;", "@mixin mixinName;", "@use mixinName;", "@call mixinName;"],
  answer: "@include mixinName;"
},
7: {
  question: "What does `&` represent in nested SASS selectors?",
  options: ["Parent selector", "Child selector", "Sibling selector", "Global selector"],
  answer: "Parent selector"
},
8: {
  question: "How do you write a comment in SASS that compiles to CSS?",
  options: ["// comment", "/* comment */", "# comment", "<!-- comment -->"],
  answer: "/* comment */"
},
9: {
  question: "How do you write a comment in SASS that does NOT appear in the compiled CSS?",
  options: ["// comment", "/* comment */", "# comment", "<!-- comment -->"],
  answer: "// comment"
},
10: {
  question: "What is the purpose of a SASS function?",
  options: ["To perform calculations", "To declare variables", "To create styles", "To write comments"],
  answer: "To perform calculations"
},
11: {
  question: "Which directive is used to define a mixin?",
  options: ["@mixin", "@include", "@function", "@use"],
  answer: "@mixin"
},
12: {
  question: "How do you import other SASS files?",
  options: ["@import 'file';", "import 'file';", "require 'file';", "@use 'file';"],
  answer: "@import 'file';"
},
13: {
  question: "Which directive replaces `@import` in newer SASS versions?",
  options: ["@use", "@include", "@mixin", "@forward"],
  answer: "@use"
},
14: {
  question: "What is a placeholder selector in SASS?",
  options: ["A selector that is not output directly", "A variable", "A function", "A mixin"],
  answer: "A selector that is not output directly"
},
15: {
  question: "How do you define a placeholder selector?",
  options: ["%placeholder {}", ".placeholder {}", "#placeholder {}", "$placeholder {}"],
  answer: "%placeholder {}"
},
16: {
  question: "Which directive is used to extend a selector?",
  options: ["@extend", "@include", "@mixin", "@inherit"],
  answer: "@extend"
},
17: {
  question: "How do you perform arithmetic operations in SASS?",
  options: ["Using variables", "Using standard math operators (+, -, *, /)", "Using functions", "You cannot perform operations"],
  answer: "Using standard math operators (+, -, *, /)"
},
18: {
  question: "What does the `@if` directive do in SASS?",
  options: ["Conditional statements", "Loops", "Mixins", "Functions"],
  answer: "Conditional statements"
},
19: {
  question: "How do you write a loop in SASS?",
  options: ["@for $i from 1 through 5 {}", "@loop $i in 5 {}", "for($i=1; $i<=5; $i++) {}", "while($i<5) {}"],
  answer: "@for $i from 1 through 5 {}"
},
20: {
  question: "How do you concatenate strings in SASS?",
  options: ["Using + operator", "Using #{ } interpolation", "Using & operator", "Using $ operator"],
  answer: "Using #{ } interpolation"
},
21: {
  question: "How do you define a function in SASS?",
  options: ["@function name() {}", "@mixin name() {}", "function name() {}", "def name() {}"],
  answer: "@function name() {}"
},
22: {
  question: "Which directive passes variables and mixins to other files?",
  options: ["@forward", "@import", "@use", "@include"],
  answer: "@forward"
},
23: {
  question: "What is the use of `@debug` in SASS?",
  options: ["Outputs debug information", "Includes files", "Defines variables", "Defines mixins"],
  answer: "Outputs debug information"
},
24: {
  question: "How do you write nested selectors in SASS?",
  options: ["By indentation or braces", "Using commas", "Using plus (+) sign", "Using & sign only"],
  answer: "By indentation or braces"
},
25: {
  question: "How can you access a parent selector in nested SASS?",
  options: ["Using &", "Using $", "Using @", "Using #"],
  answer: "Using &"
},
26: {
  question: "What is the output format of SASS files after compilation?",
  options: ["CSS", "JS", "HTML", "JSON"],
  answer: "CSS"
},
27: {
  question: "Which feature in SASS helps reduce repetitive code?",
  options: ["Variables", "Mixins", "Functions", "All of the above"],
  answer: "All of the above"
},
28: {
  question: "How do you create a color variable in SASS?",
  options: ["$primary-color: #333;", "@color: #333;", "color: $primary;", "$color: #333;"],
  answer: "$primary-color: #333;"
},
29: {
  question: "Which SASS directive is used for conditional logic besides `@if`?",
  options: ["@else", "@elseif", "@else if", "@otherwise"],
  answer: "@else"
},
30: {
  question: "Which of the following is NOT a valid SASS data type?",
  options: ["List", "Map", "Function", "Number"],
  answer: "Function"
},
31: {
  question: "How do you define a list in SASS?",
  options: ["$list: (1, 2, 3);", "$list: [1, 2, 3];", "$list: {1, 2, 3};", "$list: <1, 2, 3>;"],
  answer: "$list: (1, 2, 3);"
},
32: {
  question: "Which function returns the length of a list in SASS?",
  options: ["length()", "list-length()", "size()", "count()"],
  answer: "length()"
},
33: {
  question: "Which of these is a valid way to write a map in SASS?",
  options: ["$map: (key: value, key2: value2);", "$map: {key: value};", "$map: [key: value];", "$map: <key: value>;"],
  answer: "$map: (key: value, key2: value2);"
},
34: {
  question: "How do you access a value in a map?",
  options: ["map-get($map, key);", "$map[key];", "$map.get(key);", "map.value(key);"],
  answer: "map-get($map, key);"
},
35: {
  question: "What does the `@content` directive do in a mixin?",
  options: ["Includes content block", "Defines variables", "Imports files", "Calls other mixins"],
  answer: "Includes content block"
},
36: {
  question: "Which function returns the lightness of a color in SASS?",
  options: ["lightness()", "light()", "brightness()", "color-light()"],
  answer: "lightness()"
},
37: {
  question: "Which function darkens a color in SASS?",
  options: ["darken()", "shade()", "color-dark()", "blacken()"],
  answer: "darken()"
},
38: {
  question: "What does `@import` do in SASS?",
  options: ["Imports files", "Defines variables", "Calls mixins", "Defines functions"],
  answer: "Imports files"
},
39: {
  question: "Which directive was deprecated in favor of `@use` and `@forward`?",
  options: ["@import", "@include", "@mixin", "@extend"],
  answer: "@import"
},
40: {
  question: "How do you write an if-else statement in SASS?",
  options: ["@if condition {} @else {}", "@if condition then {}", "if condition {}", "condition ? true : false"],
  answer: "@if condition {} @else {}"
},
41: {
  question: "Which SASS feature allows nesting selectors inside one another?",
  options: ["Nested rules", "Mixins", "Functions", "Placeholders"],
  answer: "Nested rules"
},
42: {
  question: "How do you define a mixin that accepts arguments?",
  options: ["@mixin name($arg) {}", "@include name($arg) {}", "@function name($arg) {}", "function name($arg) {}"],
  answer: "@mixin name($arg) {}"
},
43: {
  question: "How do you call a mixin with arguments?",
  options: ["@include name(value);", "@mixin name(value);", "@use name(value);", "call name(value);"],
  answer: "@include name(value);"
},
44: {
  question: "Which operator concatenates strings in SASS?",
  options: ["+", "&", "~", " "],
  answer: "+"
},
45: {
  question: "How do you set a default value for a variable in SASS?",
  options: ["$var: value !default;", "$var: default value;", "$var = value;", "default $var = value;"],
  answer: "$var: value !default;"
},
46: {
  question: "What is the use of the `%` symbol in SASS selectors?",
  options: ["Placeholder selectors", "Variables", "Mixins", "Functions"],
  answer: "Placeholder selectors"
},
47: {
  question: "Which directive allows sharing variables and mixins across files?",
  options: ["@use", "@import", "@forward", "@include"],
  answer: "@use"
},
48: {
  question: "How do you write comments that get removed from the CSS output?",
  options: ["// comment", "/* comment */", "# comment", "<!-- comment -->"],
  answer: "// comment"
},
49: {
  question: "Which function lightens a color in SASS?",
  options: ["lighten()", "brighten()", "color-light()", "color-bright()"],
  answer: "lighten()"
},
50: {
  question: "How do you define a map in SASS?",
  options: ["$map: (key1: value1, key2: value2);", "$map: {key1: value1};", "$map: [key1: value1];", "$map: <key1: value1>;"],
  answer: "$map: (key1: value1, key2: value2);"
},
51: {
  question: "Which function returns the saturation of a color?",
  options: ["saturation()", "saturate()", "color-saturation()", "color-sat()"],
  answer: "saturation()"
},
52: {
  question: "How do you select all elements inside another in SASS?",
  options: ["parent { child {} }", "parent > child {}", "parent + child {}", "parent ~ child {}"],
  answer: "parent { child {} }"
},
53: {
  question: "How do you write a loop that iterates from 1 to 5 in SASS?",
  options: ["@for $i from 1 through 5 {}", "@loop $i in 5 {}", "@while $i < 5 {}", "for ($i=1; $i<=5; $i++) {}"],
  answer: "@for $i from 1 through 5 {}"
},
54: {
  question: "How do you check if a value is in a list in SASS?",
  options: ["index($list, $value)", "contains($list, $value)", "has($list, $value)", "exists($list, $value)"],
  answer: "index($list, $value)"
},
55: {
  question: "What does the `@extend` directive do?",
  options: ["Extends selectors", "Includes mixins", "Defines variables", "Creates loops"],
  answer: "Extends selectors"
},
56: {
  question: "How do you use a variable inside a string in SASS?",
  options: ["\"#{$var}\"", "\"$var\"", "'$var'", "${var}"],
  answer: "\"#{$var}\""
},
57: {
  question: "Which function returns the hue of a color?",
  options: ["hue()", "color-hue()", "getHue()", "color-h"],
  answer: "hue()"
},
58: {
  question: "Which of the following is NOT valid SASS syntax?",
  options: ["$color: red;", "@mixin example {}", "color: $color;", "function example() {}"],
  answer: "function example() {}"
},
59: {
  question: "What is the result of `darken($color, 10%)`?",
  options: ["Darkens color by 10%", "Lightens color", "Changes opacity", "No effect"],
  answer: "Darkens color by 10%"
},
60: {
  question: "How do you define a function that returns a color in SASS?",
  options: ["@function name() { @return color; }", "function name() { return color; }", "@mixin name() { @return color; }", "@function name() { return color; }"],
  answer: "@function name() { @return color; }"
},
61: {
  question: "Which directive prevents name conflicts in SASS?",
  options: ["@use", "@import", "@include", "@mixin"],
  answer: "@use"
},
62: {
  question: "What does `@debug` output?",
  options: ["Debug info during compilation", "Styles", "Errors", "Comments"],
  answer: "Debug info during compilation"
},
63: {
  question: "Which SASS feature allows conditional inclusion of styles?",
  options: ["@if", "@for", "@while", "@mixin"],
  answer: "@if"
},
64: {
  question: "How do you write a while loop in SASS?",
  options: ["@while $i < 5 {}", "while ($i < 5) {}", "loop while ($i < 5) {}", "@loop while $i < 5 {}"],
  answer: "@while $i < 5 {}"
},
65: {
  question: "What is the output of SASS files?",
  options: ["CSS", "JS", "HTML", "SASS"],
  answer: "CSS"
},
66: {
  question: "Which operator is used to perform modulo in SASS?",
  options: ["%", "/", "*", "-"],
  answer: "%"
},
67: {
  question: "Which directive allows sharing mixins and variables with other files?",
  options: ["@forward", "@import", "@use", "@include"],
  answer: "@forward"
},
68: {
  question: "What is the result of `lighten($color, 20%)`?",
  options: ["Lightens the color by 20%", "Darkens the color", "No change", "Changes transparency"],
  answer: "Lightens the color by 20%"
},
69: {
  question: "How do you comment multiple lines in SASS?",
  options: ["/* comment */", "// comment", "<!-- comment -->", "# comment"],
  answer: "/* comment */"
},
70: {
  question: "How do you pass content blocks to mixins in SASS?",
  options: ["Using `@content` directive", "Using `@include`", "Using variables", "Using functions"],
  answer: "Using `@content` directive"
},
71: {
  question: "How do you check if a map contains a key in SASS?",
  options: ["map-has-key($map, $key)", "map-key-exists($map, $key)", "map-contains($map, $key)", "map-has($map, $key)"],
  answer: "map-has-key($map, $key)"
},
72: {
  question: "Which function merges two maps in SASS?",
  options: ["map-merge()", "map-combine()", "map-concat()", "map-add()"],
  answer: "map-merge()"
},
73: {
  question: "What is the output of `nth((a, b, c), 2)`?",
  options: ["a", "b", "c", "Error"],
  answer: "b"
},
74: {
  question: "Which operator is used for division in SASS?",
  options: ["/", "*", "%", "-"],
  answer: "/"
},
75: {
  question: "How do you define a variable default value in SASS?",
  options: ["$var: value !default;", "$var: default value;", "$var = value;", "default $var = value;"],
  answer: "$var: value !default;"
},
76: {
  question: "How do you create an empty list in SASS?",
  options: ["()", "[]", "{}", "<>"],
  answer: "()"
},
77: {
  question: "What does the `inspect()` function do in SASS?",
  options: ["Returns a string representation of a value", "Converts value to color", "Returns length of list", "Outputs debug info"],
  answer: "Returns a string representation of a value"
},
78: {
  question: "How do you write an else-if statement in SASS?",
  options: ["@else if", "@elseif", "@else-if", "@elsif"],
  answer: "@else if"
},
79: {
  question: "Which of the following is NOT a valid SASS data type?",
  options: ["List", "Map", "Color", "Array"],
  answer: "Array"
},
80: {
  question: "How do you select a sibling element in SASS?",
  options: ["& + selector", "& > selector", "& ~ selector", "& selector"],
  answer: "& + selector"
},
81: {
  question: "How do you perform string interpolation in SASS?",
  options: ["#{variable}", "${variable}", "$variable", "%{variable}"],
  answer: "#{variable}"
},
82: {
  question: "What will be the output of `opacify($color, 0.2)`?",
  options: ["Increase opacity by 0.2", "Decrease opacity by 0.2", "Set opacity to 0.2", "No change"],
  answer: "Increase opacity by 0.2"
},
83: {
  question: "Which function darkens a color by a percentage?",
  options: ["darken()", "lighten()", "saturate()", "desaturate()"],
  answer: "darken()"
},
84: {
  question: "Which directive allows you to pass a content block to a mixin?",
  options: ["@content", "@include", "@mixin", "@use"],
  answer: "@content"
},
85: {
  question: "Which function returns the alpha transparency of a color?",
  options: ["alpha()", "opacity()", "transparent()", "rgba()"],
  answer: "alpha()"
},
86: {
  question: "How do you define a placeholder selector in SASS?",
  options: ["%placeholder {}", ".placeholder {}", "#placeholder {}", "$placeholder {}"],
  answer: "%placeholder {}"
},
87: {
  question: "Which function returns the saturation of a color?",
  options: ["saturation()", "saturate()", "color-saturation()", "color-sat()"],
  answer: "saturation()"
},
88: {
  question: "Which operator concatenates strings in SASS?",
  options: ["+", "&", "~", " "],
  answer: "+"
},
89: {
  question: "How do you write a while loop in SASS?",
  options: ["@while $i < 5 {}", "while ($i < 5) {}", "loop while ($i < 5) {}", "@loop while $i < 5 {}"],
  answer: "@while $i < 5 {}"
},
90: {
  question: "What is the syntax for a mixin with arguments?",
  options: ["@mixin name($arg1, $arg2) {}", "@mixin name[] {}", "@include name($arg1, $arg2) {}", "@function name($arg1, $arg2) {}"],
  answer: "@mixin name($arg1, $arg2) {}"
},
91: {
  question: "How do you include a mixin without arguments?",
  options: ["@include mixinName;", "@mixin mixinName;", "@include mixinName();", "@use mixinName;"],
  answer: "@include mixinName;"
},
92: {
  question: "How do you access the last element of a list?",
  options: ["nth($list, -1)", "last($list)", "end($list)", "nth($list, length($list))"],
  answer: "nth($list, -1)"
},
93: {
  question: "Which function is used to combine two lists in SASS?",
  options: ["append()", "join()", "concat()", "list-merge()"],
  answer: "append()"
},
94: {
  question: "Which directive is used to forward variables and mixins to other files?",
  options: ["@forward", "@import", "@use", "@include"],
  answer: "@forward"
},
95: {
  question: "What is the difference between `@use` and `@import`?",
  options: ["`@use` is newer and modular, `@import` is deprecated", "`@import` is newer", "No difference", "`@use` only imports variables"],
  answer: "`@use` is newer and modular, `@import` is deprecated"
},
96: {
  question: "Which of these is NOT a valid SASS list function?",
  options: ["length()", "nth()", "size()", "append()"],
  answer: "size()"
},
97: {
  question: "What does `@debug` do?",
  options: ["Prints debugging info during compilation", "Stops compilation", "Defines variables", "Includes files"],
  answer: "Prints debugging info during compilation"
},
98: {
  question: "Which function returns the percentage of red in a color?",
  options: ["red()", "r(),", "color-red()", "getRed()"],
  answer: "red()"
},
99: {
  question: "Which directive allows you to create reusable styles?",
  options: ["@mixin", "@include", "@extend", "@function"],
  answer: "@mixin"
},
100: {
  question: "What does the `@content` directive do?",
  options: ["Includes content inside mixins", "Defines variables", "Calls functions", "Imports files"],
  answer: "Includes content inside mixins"
}
};

// add event start 
html.addEventListener('click' , htmlaction);
css.addEventListener('click' , cssaction);
js.addEventListener('click' , jsaction);
scss.addEventListener('click' , scssaction);
submitbtn.addEventListener('click' , submitbtnfunction);
backHomeBtn.addEventListener('click' , backhomefunction);
togglebtn.addEventListener('click', togglefunction);



topleftlogo.appendChild(icon);
topleftlogo.appendChild(heading);


setTimeout(function() {
  prograssChild.style.width = (Number(tenof.innerText) * 10) + '%';
}, 500);


function lightthem() {
     
    togglebtn.style.justifyContent = "end";
    body.style.backgroundColor = '#f5f7fa';
    document.querySelector('.top-right').style.color = '#333';
    const rightChilds = document.querySelectorAll('.right-child');
    rightChilds.forEach(child => {
      child.style.backgroundColor = '#e9f0f9';
      child.style.color = '#333';
      child.querySelector('i').style.color = '#4a7bff';
    });

    let heading = document.querySelectorAll('.parents1 .bottom .left h1');
    heading.forEach(child => {
      child.style.color = '#2c3e50'
    });
    document.querySelector('.parents1 .bottom .left p').style.color = '#555';
    document.querySelector('.parents2-bottom-left h1').style.color = '#2c3e50';
    document.querySelector('.parents2-bottom-left p').style.color = '#555';

   
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
      section.style.backgroundColor = '#ffffff';
      section.style.color = '#333';
      section.style.border = '1px solid #e0e0e0';
      section.querySelector('div').style.backgroundColor = '#e9f0f9';
      section.querySelector('div').style.color = '#4a7bff';
    });

    
    document.querySelector('.button').style.backgroundColor = '#4a7bff';

   
    document.querySelector('.prograss-parent').style.backgroundColor = '#e0e0e0';
    document.querySelector('.prograss-child').style.backgroundColor = '#4a7bff';

    
    document.querySelector('.result-box').style.backgroundColor = '#ffffff';
    document.querySelector('.result-box').style.color = '#333';
    document.querySelector('.result-box button').style.backgroundColor = '#4a7bff';

    
    togglebtn.style.backgroundColor = '#d0d7e3';
}
function darkthem() {
  togglebtn.style.justifyContent = "start";
    body.style.backgroundColor = '#313E51';
    document.querySelector('.top').style.backgroundColor = '';
    document.querySelector('.top').style.borderBottom = '';
    document.querySelector('.top-right').style.color = 'white';
    const rightChilds = document.querySelectorAll('.right-child');
    rightChilds.forEach(child => {
      child.style.backgroundColor = '#3C4D67';
      child.style.color = 'white';
      child.querySelector('i').style.color = 'white';
    });
     let heading = document.querySelectorAll('.parents1 .bottom .left h1');
    heading.forEach(child => {
      child.style.color = 'white'
    });
    document.querySelector('.parents1 .bottom .left p').style.color = 'white';
    document.querySelector('.parents2-bottom-left h1').style.color = 'white';
    document.querySelector('.parents2-bottom-left p').style.color = 'gainsboro';
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
      section.style.backgroundColor = '#3C4D67';
      section.style.color = 'white';
      section.style.border = '';
      section.querySelector('div').style.backgroundColor = '#F6F5FD';
      section.querySelector('div').style.color = '#3C4D67';
    });
    document.querySelector('.button').style.backgroundColor = '#A629F5';
    document.querySelector('.prograss-parent').style.backgroundColor = 'gray';
    document.querySelector('.prograss-child').style.backgroundColor = '#A629F5';
    document.querySelector('.result-box').style.backgroundColor = '#1e1e2f';
    document.querySelector('.result-box').style.color = '#fff';
    document.querySelector('.result-box button').style.backgroundColor = '#4caf50';
    togglebtn.style.backgroundColor = '#2458a7';
}



function togglefunction() {
  optionaPARENTS.style.backgroundColor = "";
  optionbPARENTS.style.backgroundColor = "";
  optioncPARENTS.style.backgroundColor = "";
  optiondPARENTS.style.backgroundColor = "";

  if (togglecount == 0) {
      togglecount = 1;
      lightthem();

  } 
  else {
    togglecount = 0;
    darkthem();
}
}
optionaPARENTS.addEventListener("click", function () {
  if(count == 0) {
    resetOptionBackgrounds();
    if(togglecount == 0) {
      optionaPARENTS.style.backgroundColor = "#A629F5";
    }
    else{
      optionaPARENTS.style.backgroundColor = "#dcaef8ff";
    }
    count++;
    optionAcount++;
  }
   else {
    alert('you can not choice many option');
  }
});

optionbPARENTS.addEventListener("click", function () {
  if(count == 0) {
    resetOptionBackgrounds();
    optionbPARENTS.style.backgroundColor = "#A629F5";
    count++;
    optionBcount++;
  }
  else {
    alert('you can not choice many option');
  }
});

optioncPARENTS.addEventListener("click", function () {
  if(count == 0) {
    resetOptionBackgrounds();
    optioncPARENTS.style.backgroundColor = "#A629F5";
    count++;
    optionCcount++;
  }
   else {
    alert('you can not choice many option');
  }
});

optiondPARENTS.addEventListener("click", function () {
  if(count == 0) {
    resetOptionBackgrounds();
    optiondPARENTS.style.backgroundColor = "#A629F5";
    count++;
    optionDcount++;
  }
   else {
    alert('you can not choice many option');
  }
});


function checkanswer(){
  if(optionAcount == 1) {
     sombabboAnswer = optionA.innerText;
     if(sombabboAnswer == answer[0]) {
      result++;
     }
  }
  if(optionBcount == 1) {
    sombabboAnswer = optionB.innerText;
    if(sombabboAnswer == answer[0]) {
      result++;
     }
  }
  if(optionCcount == 1) {
    sombabboAnswer = optionC.innerText;
    if(sombabboAnswer == answer[0]) {
      result++;
     }
  }
  if(optionDcount == 1) {
    sombabboAnswer = optionD.innerText;
    if(sombabboAnswer == answer[0]) {
      result++;
     }
  }
}

if (result <= 3) message.innerText = "You need to practice more! 😅";
else if (result <= 6) message.innerText = "Good effort, keep going! 👍";
else if (result <= 8) message.innerText = "Great job! 👏";
else message.innerText = "Awesome bro! 🏆🎉";

function htmlaction() {
  checkanswer();
  let number =[];
  let myobject = [];
  let rendom = Math.floor(Math.random() * 100) ; 
  number.push(rendom);
  for (let key in htmlquize) {
    if(number.includes(Number(key))) {
      myobject.push(htmlquize[key]);
    }
  }
  question.innerText = myobject[0].question;
  optionA.innerText=myobject[0].options[0];
  optionB.innerText=myobject[0].options[1];
  optionC.innerText=myobject[0].options[2];
  optionD.innerText=myobject[0].options[3];
  answer.push(myobject[0].answer);
  parent1.style.display = 'none';
  parent2.style.display = 'flex';
  heading.innerText = 'HTML';
  icon.className = "fa-brands fa-html5 icon";
  htmlclickchecker ++;
  topleftlogo.style.visibility = 'visible';
}

function cssaction() {
  let number =[];
  let myobject = [];
  let rendom = Math.floor(Math.random() * 100) ; 
  number.push(rendom);
  for (let key in cssquize) {
    if(number.includes(Number(key))) {
      myobject.push(cssquize[key]);
    }
  }

  question.innerText = myobject[0].question;
  optionA.innerText=myobject[0].options[0];
  optionB.innerText=myobject[0].options[1];
  optionC.innerText=myobject[0].options[2];
  optionD.innerText=myobject[0].options[3];
  answer.push(myobject[0].answer);
  parent1.style.display = 'none';
  parent2.style.display = 'flex';
  heading.innerText = 'css';
  icon.className = "fa-brands fa-css3 icon";
  cssclickchecker ++;
  topleftlogo.style.visibility = 'visible';
}




function jsaction() {
  let number =[];
  let myobject = [];
  let rendom = Math.floor(Math.random() * 100) ; 
  number.push(rendom);
  for (let key in jsquize) {
    if(number.includes(Number(key))) {
      myobject.push(jsquize[key]);
    }
  }
  question.innerText = myobject[0].question;
  optionA.innerText=myobject[0].options[0];
  optionB.innerText=myobject[0].options[1];
  optionC.innerText=myobject[0].options[2];
  optionD.innerText=myobject[0].options[3];
  answer.push(myobject[0].answer);
  parent1.style.display = 'none';
  parent2.style.display = 'flex';
  heading.innerText = 'Javascript';
  icon.className = "fa-brands fa-js icon";
  jsclickchecker ++;
  topleftlogo.style.visibility = 'visible';
}




function scssaction() {
  let number =[];
  let myobject = [];
  let rendom = Math.floor(Math.random() * 100);
  number.push(rendom);
  for (let key in sassquize) {
    if(number.includes(Number(key))) {
      myobject.push(sassquize[key]);
    }
  }
  question.innerText = myobject[0].question;
  optionA.innerText=myobject[0].options[0];
  optionB.innerText=myobject[0].options[1];
  optionC.innerText=myobject[0].options[2];
  optionD.innerText=myobject[0].options[3];
  answer.push(myobject[0].answer);
  parent1.style.display = 'none';
  parent2.style.display = 'flex';
  heading.innerText = 'scss';
  icon.className = "fa-brands fa-sass icon";
  sassclickchecker ++;
  topleftlogo.style.visibility = 'visible';
}



function resetOptionBackgrounds() {
   if (togglecount == 0) {
    optionaPARENTS.style.backgroundColor = "";
    optionbPARENTS.style.backgroundColor = "";
    optioncPARENTS.style.backgroundColor = "";
    optiondPARENTS.style.backgroundColor = "";
  } else {
    optionaPARENTS.style.backgroundColor = "#ffffff"; 
    optionbPARENTS.style.backgroundColor = "#ffffff";
    optioncPARENTS.style.backgroundColor = "#ffffff";
    optiondPARENTS.style.backgroundColor = "#ffffff";
  }
    count = 0;
    optionAcount = 0;
    optionBcount = 0;
    optionCcount = 0;
    optionDcount = 0;
}
function cleareoption() {
  optionA.innerText = "";
  optionB.innerText = "";
  optionC.innerText = "";
  optionD.innerText = "";
}

function submitbtnfunction() {
  if(count > 0) {
    if(tenofcount <= 9) {
  checkanswer();
  if(htmlclickchecker == 1) {
    rendomObject.length = 0;
    rendomNumber.length = 0;
    let rendom = Math.floor(Math.random() * 100);
    rendomNumber.push(rendom);
    for(let key in htmlquize) {
      if(rendomNumber.includes(Number(key))) {
        rendomObject.push(htmlquize[key]);
    }
  }
  resetOptionBackgrounds()
  cleareoption();
  question.innerText = rendomObject[0].question;
  optionA.innerText = rendomObject[0].options[0];
  optionB.innerText = rendomObject[0].options[1];
  optionC.innerText = rendomObject[0].options[2];
  optionD.innerText = rendomObject[0].options[3];
  answer.length = 0;
  answer.push(rendomObject[0].answer);
  tenofcount++;
  tenof.innerText = tenofcount;
  setTimeout(function() {
  prograssChild.style.width = (Number(tenof.innerText) * 10) + '%';
  }, 500);

  }
  if(cssclickchecker == 1) {
    rendomObject.length = 0;
    rendomNumber.length = 0;
    let rendom = Math.floor(Math.random() * 100);
    rendomNumber.push(rendom);
    for(let key in cssquize) {
      if(rendomNumber.includes(Number(key))) {
        rendomObject.push(cssquize[key]);
    }
  }
  resetOptionBackgrounds()
  cleareoption();
  question.innerText = rendomObject[0].question;
  optionA.innerText = rendomObject[0].options[0];
  optionB.innerText = rendomObject[0].options[1];
  optionC.innerText = rendomObject[0].options[2];
  optionD.innerText = rendomObject[0].options[3];
  answer.length = 0;
  answer.push(rendomObject[0].answer);
  tenofcount++;
  tenof.innerText = tenofcount;
  setTimeout(function() {
  prograssChild.style.width = (Number(tenof.innerText) * 10) + '%';
  }, 500);

  }
  if(jsclickchecker == 1) {
    rendomObject.length = 0;
    rendomNumber.length = 0;
    let rendom = Math.floor(Math.random() * 100);
    rendomNumber.push(rendom);
    for(let key in jsquize) {
      if(rendomNumber.includes(Number(key))) {
        rendomObject.push(jsquize[key]);
      }
    }
  resetOptionBackgrounds()
  cleareoption();
  question.innerText = rendomObject[0].question;
  optionA.innerText = rendomObject[0].options[0];
  optionB.innerText = rendomObject[0].options[1];
  optionC.innerText = rendomObject[0].options[2];
  optionD.innerText = rendomObject[0].options[3];
  answer.length = 0;
  answer.push(rendomObject[0].answer);
  tenofcount++;
  tenof.innerText = tenofcount;
  setTimeout(function() {
  prograssChild.style.width = (Number(tenof.innerText) * 10) + '%';
  }, 500);


  }
  if(sassclickchecker == 1) {
    rendomObject.length = 0;
    rendomNumber.length = 0;
    let rendom = Math.floor(Math.random() * 100);
    rendomNumber.push(rendom);
    for(let key in sassquize) {
      if(rendomNumber.includes(Number(key))) {
        rendomObject.push(sassquize[key]);
      }
    }
  resetOptionBackgrounds()
  cleareoption();
  question.innerText = rendomObject[0].question;
  optionA.innerText = rendomObject[0].options[0];
  optionB.innerText = rendomObject[0].options[1];
  optionC.innerText = rendomObject[0].options[2];
  optionD.innerText = rendomObject[0].options[3];
  answer.length = 0;
  answer.push(rendomObject[0].answer);
  tenofcount++;
  tenof.innerText = tenofcount;
  setTimeout(function() {
    prograssChild.style.width = (Number(tenof.innerText) * 10) + '%';
  }, 500);

  }
}

  else{
    parent2.style.display= 'none';
    resultbox.style.display = 'flex';
    correctAnwer.innerText = result;
    header.style.display = 'none';
  }  
  }
  else {
    alert('please select 1 option')
  }
}

function backhomefunction() {
  window.location.reload();
}