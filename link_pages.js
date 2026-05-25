const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const dir = 'f:\\Hvac webiste 1';
const files = ['index.html', 'about.html', 'services.html', 'areas.html', 'reviews.html', 'contact.html'];

files.forEach(file => {
  const filePath = path.join(dir, file);
  if (!fs.existsSync(filePath)) return;
  
  const content = fs.readFileSync(filePath, 'utf8');
  const $ = cheerio.load(content);
  
  $('a').each((i, el) => {
    const $el = $(el);
    const text = $el.text().trim().toUpperCase();
    
    // Replace text matches
    if (text === 'SERVICES') {
      $el.attr('href', 'services.html');
    } else if (text === 'ABOUT') {
      $el.attr('href', 'about.html');
    } else if (text === 'REVIEWS') {
      $el.attr('href', 'reviews.html');
    } else if (text === 'AREAS') {
      $el.attr('href', 'areas.html');
    } else if (text === 'CONTACT') {
      $el.attr('href', 'contact.html');
    } 
    // Logo links
    else if (text.includes('MAX-VOLT HVAC')) {
      $el.attr('href', 'index.html');
    }
  });
  
  fs.writeFileSync(filePath, $.html(), 'utf8');
  console.log('Successfully updated ' + file);
});
