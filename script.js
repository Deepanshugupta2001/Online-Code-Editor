const hcbutton = document.querySelector('.chtml');
const htmlinput = document.getElementById('htmlinput');

hcbutton.addEventListener('click', () => {
    // hcbutton.clear();
    htmleditor.setValue('');
    // console.log("Button cLICKED");
})


const htmleditor = CodeMirror.fromTextArea(htmlinput, {
    mode: "htmlmixed",
    lineNumbers: true,
    theme: 'eclipse',
    autoCloseTags: true,
    matchbrackets : true ,
    autoCloseBrackets : true
})
const ccssbutton = document.querySelector('.ccss');
const cssinput = document.getElementById('cssinput');
ccssbutton.onclick = () => {
    csseditor.setValue('');
}

const csseditor =CodeMirror.fromTextArea(cssinput,{
    mode : "css",
    lineNumbers : true ,
    theme: 'eclipse',
    autoCloseBrackets : true ,
    autoCloseTags: true,
    matchbrackets : true 
})
const cjsbutton = document.querySelector('.cjs');
const jsinput = document.getElementById('jsinput');
cjsbutton.onclick = () => {
    jseditor.setValue('');
}

const jseditor = CodeMirror.fromTextArea(jsinput,{
    mode: "js",
    lineNumbers: true,
    theme: 'eclipse',
    autoCloseTags: true,
    matchbrackets : true ,
    autoCloseBrackets : true
})
// console.log(htmleditor.getValue());
// const htmlcode = htmlinput.value;
const iframe = document.getElementById('htmlcss');

//   function updateEditorSize() {
//         editorInstance.setSize(htmleditor.offsetWidth, htmleditor.offsetHeight);
//     }
//     updateEditorSize();
function outputchange() {
    const htmlcode = `<!DOCTYPE html>
                    <html lang="en">
                    <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Document</title>
                    <style>${csseditor.getValue()}</style>
                    </head>
                    <body>
                        ${htmleditor.getValue()}
                        <script>${jseditor.getValue()}</script>
                    </body>
                    </html>`;

    // console.log(htmlcode)

    iframe.srcdoc = htmlcode;
    localStorage.getItem('html',htmleditor.getValue());
    localStorage.getItem('css',csseditor.getValue());
    localStorage.getItem('js',jseditor.getValue());

    //     const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
    // iframeDoc.open();
    // iframeDoc.write(htmlcode);
    // iframeDoc.close();
    return {
      Html: htmleditor.getValue()
    }
}

htmleditor.on('change', outputchange)
csseditor.on('change', outputchange);
jseditor.on('change', outputchange);
outputchange();

// const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
// iframeDoc.open();
// iframeDoc.write(htmlcode);
// iframeDoc.close();
console.log(htmleditor.getValue());
// console.log(htmleditor.innerText);
const bdhtml = document.getElementById('dhtml');
const filename = 'index.html';
// const Html = htmleditor.getValue();
// HTML File Download

bdhtml.addEventListener('click', (e) => {
  e.preventDefault()
    console.log("Button CLicked");
  const { Html } = outputchange();
  // console.log(HTML)

  const blob = new Blob([Html], { type: 'text/html' })

  const url = URL.createObjectURL(blob)

  const link = document.createElement("a")

  link.href = url
  link.download = filename

  link.click();

  URL.revokeObjectURL(url);
})

// CSS File Download:-
const dcss = document.getElementById('dcss');
const filename2 = 'style.css';
const Css = csseditor.getValue();
dcss.addEventListener('click', (e) => {
  e.preventDefault()
    console.log("Button 2 CLicked");
//   const { Html } = livepreview()

  const blob2 = new Blob([Css], { type: 'text/css' })

  const url2 = URL.createObjectURL(blob2)

  const link2 = document.createElement("a")

  link2.href = url2
  link2.download = filename2

  link2.click();

  URL.revokeObjectURL(url2);
})

// JS File Download :- 
const djs = document.getElementById('djs');
const filename3 = 'script.js';
const js = jseditor.getValue();
djs.addEventListener('click', (e) => {
  e.preventDefault()
    console.log("Button 3 CLicked");
//   const { Html } = livepreview()

  const blob3 = new Blob([js], { type: 'text/js' })

  const url3 = URL.createObjectURL(blob3)

  const link3 = document.createElement("a")

  link3.href = url3
  link3.download = filename3

  link3.click();

  URL.revokeObjectURL(url3);
})

// Console Functionality :-
const iframejs = document.getElementById('jsconsole');
const RunJs = document.getElementById('RunJs');

RunJs.addEventListener('click',(e)=>{
  e.preventDefault()

  const consolediv = document.getElementById('jsconsole');  
  consolediv.textContent = '';

  const originalLog = console.log;
  const originalError = console.error;
  const originalWarning = console.warn;

  console.log = (...args)=>{
    consolediv.textContent += args.join(' ') + '\n'
    originalLog.apply(console,args);
  }

  console.error = (...args) =>{
    consolediv.textContent += args.join(' ') + '\n'
    originalError.apply(console, args);
  }

  console.warn = (...args)=>{
     consolediv.textContent += args.join(' ') + '\n'
    originalWarning.apply(console, args); 
  }

  try {
    eval(jseditor.getValue());
  } catch (error) {
    console.log(error);
  }

  // restore console
  console.log = originalLog;
  console.error = originalError;
  console.warn = originalWarning;
})