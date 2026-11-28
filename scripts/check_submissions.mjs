import { execSync } from 'child_process';
try {
  const out = execSync('npx netlify api listSiteSubmissions --data "{\\"site_id\\":\\"ee3bc932-c65e-41fc-a42f-b09c977f038c\\"}"', { encoding: 'utf8' });
  const submissions = JSON.parse(out);
  const real = submissions.filter(s => s.email !== 'reports@concreet.co.uk');
  console.log(`Found ${real.length} real customer inquiries:`);
  real.forEach((s, i) => {
    console.log(`\n=== [Lead ${i + 1}] Date: ${s.created_at} ===`);
    console.log(`Name: ${s.name || s.data?.['first-name'] || s.data?.name || 'N/A'}`);
    console.log(`Email: ${s.email || s.data?.email || 'N/A'}`);
    console.log(`Phone: ${s.data?.phone || 'N/A'}`);
    console.log(`Interest: ${s.data?.interest || s.data?.subject || 'N/A'}`);
    console.log(`Message: ${s.data?.message || 'N/A'}`);
  });
} catch (e) {
  console.error(e.message);
}
