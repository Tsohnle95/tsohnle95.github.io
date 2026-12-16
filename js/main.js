console.log('hello world!');

const projects = [
  {
    href: 'parentcare.html', 
    title: 'ParentCare', 
    image: 'img/main-parentcare.png', 
    desc: 'A website and searchable library of 700+ resources for an Edmonton non-profit supporting bereaved families.'
  },
  
  {
    href: 'umbra.html', // wordism
    title: 'Umbra', 
    image: 'img/main-chatbot.png', 
    desc: 'A full-stack chatbot with streaming replies and conversation history, built without a framework.'
  },
  
  {
    href: 'vela.html', 
    title: 'Vela', 
    image: 'img/main-vela.png', 
    desc: 'I built my own code editor for macOS so I could keep the workflow I loved in VS Code and choose which AI providers I use.'
  },
  
  {
    href: 'rebind.html', 
    title: 'Rebind', 
    image: 'img/rebind.png', 
    desc: 'I got tired of looking up how to change a key binding in Corsair’s iCUE, so I built my own open-source mouse and keyboard app for macOS.'
  },
  
  {
    href: 'luno.html', 
    title: 'Luno', 
    image: 'img/main-luno.png', 
    desc: 'An offline-first music player for exploring a local music collection.'
  },
  
  {
    href: 'luno-mobile.html', 
    title: 'Luno Mobile', 
    image: 'img/main-luno-mobile.jpg', 
    desc: 'An Android music player for listening to tracks stored on your phone.'
  },

  {
    href: 'handy-terminal.html',
    title: 'HandyTerminal',
    image: 'img/handy-thumb.png',
    desc: 'I got tired of having terminal windows all over my desktop, so I tucked them into one drop-down panel on my Mac.'
  },

  {
    href: 'parakeet-keyboard.html',
    title: 'Parakeet Keyboard',
    image: 'img/parakeet-letters.png',
    desc: 'I added offline dictation to HeliBoard so I could customize my Android keyboard and keep my voice recordings on my phone.'
  },

  {
    href: 'snapnote.html',
    title: 'SnapNote',
    image: 'img/snapnote-window.png',
    desc: 'I built SnapNote so I could point at a problem on my screen, add a little context and paste it straight into a coding agent.'
  },

  {
    href: 'soundbar.html',
    title: 'Soundbar',
    image: 'img/soundbar.png',
    desc: 'I built a volume mixer for macOS so I could turn Microsoft Teams way down without turning everything else down with it.'
  },

  {
    href: 'dinobase.html',
    title: 'The DinoBase',
    image: 'img/landing.png',
    desc: 'A searchable dinosaur catalogue with a protected area for managing entries.'
  },
]

const projectList = document.querySelector('.project-list');
if (projectList) {
  projectList.innerHTML = projects.map(p => `
    <a href="${p.href}">
    <img class="shot radius" src="${p.image}" alt="">
    <div><b>${p.title}</b><p>${p.desc}</p></div>
    </a>`).join('');
}





