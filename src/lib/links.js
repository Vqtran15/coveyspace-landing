// Where the website's buttons send people in the app. The sign-up screen opens on "Create New Group" with
// mode=create and on "Join a Group" otherwise (coveyspace-app AuthPage).
const APP = 'https://app.coveyspace.com'

export const LOGIN_URL = `${APP}/login`
export const START_URL = `${APP}/login?tab=signup&mode=create` // a leader starting a group
export const JOIN_URL  = `${APP}/login?tab=signup`             // a member with an invite code

// The live demo: a sample group, nothing saved (coveyspace-app src/demo). Shown in a frame on the home page.
export const DEMO_URL = 'https://demo.coveyspace.com'
