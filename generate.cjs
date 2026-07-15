const fs = require('fs');
const path = require('path');

const components = [
  'Navbar', 'Hero', 'About', 'Story', 'Programs', 'Impact',
  'Students', 'Farmers', 'IndiaMap', 'Transparency', 'Gallery',
  'Volunteer', 'CSR', 'News', 'FAQ', 'Contact', 'Footer'
];

components.forEach(comp => {
  const content = `import React from 'react';

const ${comp} = () => {
  return (
    <section id="${comp.toLowerCase()}" className="py-20 min-h-screen flex items-center justify-center">
      <h2 className="text-4xl font-bold text-charcoal font-sans">
        <span className="font-serif text-primary">${comp}</span> Section
      </h2>
    </section>
  );
};

export default ${comp};
`;
  
  fs.writeFileSync(path.join(__dirname, 'src', 'components', `${comp}.tsx`), content);
});
