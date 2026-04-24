#!/usr/bin/env node
import { Command } from 'commander';

const program = new Command();

program
  .name('create-prakash-site')
  .description('Scaffold a new site in the prakash-framework ecosystem')
  .version('0.0.1');

program
  .command('new <site-name>')
  .description('Create a new site from a template')
  .option('-t, --template <template>', 'Site template to use', 'next-app')
  .option('--tier <tier>', 'Tier override (3, 4, or 5)', '5')
  .action((siteName: string, options: { template: string; tier: string }) => {
    console.log(`\n🚧 create-prakash-site is not yet implemented.`);
    console.log(`   Site name: ${siteName}`);
    console.log(`   Template:  ${options.template}`);
    console.log(`   Tier:      ${options.tier}`);
    console.log(`\nPhase 4 will add full scaffold support.\n`);
  });

program
  .command('list-templates')
  .description('List available site templates')
  .action(() => {
    console.log('\nAvailable templates (Phase 4):');
    console.log('  - next-app    Next.js 14+ App Router site');
    console.log('  - next-pages  Next.js 14+ Pages Router site (legacy)');
    console.log('');
  });

program.parse(process.argv);
