#!/usr/bin/env node

const boxen = require('boxen');
const chalk = require('chalk');

const card = boxen(`
${chalk.bold('Joshua Wu')} | Software Engineer
${chalk.bold('-'.repeat(40))}

// Comment out Josh's info
// ${chalk.bold('Github:')} https://github.com/jwu910
// ${chalk.bold('LinkedIn:')} https://linkedin.com/in/wujoshua
// ${chalk.bold('NPM:')} https://www.npmjs.com/~jwu910
// ${chalk.bold('Portfolio:')} https://joshuawu.me
// ${chalk.bold('Schedule a Mentorship Call:')} https://adplist.org/mentors/joshua-wu?session=28642-11-with-josh-wu

${chalk.bold('Github:')} https://github.com/Chau-Nguyen-Developer
${chalk.bold('LinkedIn:')} https://www.linkedin.com/in/ngoc-chau-nguyen-cpp/
${chalk.bold('Substack Blog:')} https://ngocchaun1.substack.com/

${chalk.bold('Card: ')} npx chaunguyen
`,
    {
        borderColor: 'orange',
        borderStyle: 'double',
        padding: 2,
    }
);

console.log(card);
