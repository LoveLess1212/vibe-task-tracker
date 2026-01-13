
/**
 * ZenTask Jira Crawler (Browser Console Version)
 * --------------------------------------------
 * 1. Navigate to your Jira Cloud domain (e.g. yourcompany.atlassian.net)
 * 2. Open Console (F12)
 * 3. Configure the variables below
 * 4. Run the script.
 */

(async function() {
    // --- CONFIGURATION ---
    const CONFIG = {
        domain: 'YOUR_DOMAIN.atlassian.net', // e.g., acme.atlassian.net
        email: 'your.email@company.com',
        apiToken: 'YOUR_API_TOKEN', // Create at: https://id.atlassian.com/manage-profile/security/api-tokens
        defaultWD: 1 // Default Working Day allowance if not found in Jira
    };

    console.log("%c[ZenTask]%c Starting Jira Fetch...", "color: #4f46e5; font-weight: bold", "");

    // JQL: Issues assigned to me AND not resolved
    const jql = 'assignee = currentUser() AND resolution = Unresolved';
    const jiraUrl = `https://${CONFIG.domain}/rest/api/3/search?jql=${encodeURIComponent(jql)}&fields=summary,customfield_10016`; // customfield_10016 is often Story Points or Estimate

    const headers = new Headers();
    // Jira uses Basic Auth: base64(email:apiToken)
    headers.set('Authorization', 'Basic ' + btoa(CONFIG.email + ":" + CONFIG.apiToken));
    headers.set('Accept', 'application/json');

    try {
        const response = await fetch(jiraUrl, { method: 'GET', headers });
        
        if (!response.ok) {
            throw new Error(`Jira API error: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        const issues = data.issues || [];

        const formattedTasks = issues.map(issue => {
            // Try to find a numeric estimate. Jira field IDs vary, check your field ID if defaultWD is always used.
            const estimate = issue.fields.customfield_10016 || CONFIG.defaultWD;
            return {
                name: `[${issue.key}] ${issue.fields.summary}`,
                wd: parseFloat(estimate) || CONFIG.defaultWD
            };
        });

        console.log("%c[ZenTask]%c Success! Found " + formattedTasks.length + " tasks.", "color: #16a34a; font-weight: bold", "");
        console.log("Copy the JSON below and paste into ZenTask Import:");
        console.log(JSON.stringify(formattedTasks, null, 2));
        
        // Final feedback
        alert(`Found ${formattedTasks.length} tickets. Copy the JSON from the console!`);

    } catch (err) {
        console.error("%c[ZenTask]%c Error: " + err.message, "color: #dc2626; font-weight: bold", "");
        console.info("Common fixes:\n1. Ensure you are on your Jira domain (CORS).\n2. Verify API Token and Email.\n3. Check your JQL syntax.");
    }
})();
