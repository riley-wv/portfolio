// If a project was opened over the house and then reloaded, Back changes the address without loading the house. Load it.
addEventListener('popstate', () => location.reload());
