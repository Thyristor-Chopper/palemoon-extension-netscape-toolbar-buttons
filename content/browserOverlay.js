const reg = Components.classes['@mozilla.org/windows-registry-key;1'].createInstance(Components.interfaces.nsIWindowsRegKey);

function openSearchPage() {
	openUILinkIn(document.getElementById('searchbar').currentEngine.getSubmission(null).uri.spec, getBoolPref('browser.search.openintab') ? 'tab' : 'current', null, null);
}

function guideTheInternet() {
	openUILinkIn('http://guide.netscape.com/', getBoolPref('browser.search.openintab') ? 'tab' : 'current', null, null);
}

function guidePeople() {
	openUILinkIn('http://guide.netscape.com/guide/people.html', getBoolPref('browser.search.openintab') ? 'tab' : 'current', null, null);
}

function guideYellowPages() {
	openUILinkIn('http://guide.netscape.com/guide/yellow_pages.html', getBoolPref('browser.search.openintab') ? 'tab' : 'current', null, null);
}

function guideWhatsNew() {
	openUILinkIn('http://guide.netscape.com/guide/whats_new.html', getBoolPref('browser.search.openintab') ? 'tab' : 'current', null, null);
}

function guideWhatsCool() {
	openUILinkIn('http://guide.netscape.com/guide/whats_cool.html', getBoolPref('browser.search.openintab') ? 'tab' : 'current', null, null);
}

function openMail() {
	reg.open(Components.interfaces.nsIWindowsRegKey.ROOT_KEY_LOCAL_MACHINE, 'SOFTWARE\\Clients\\Mail', Components.interfaces.nsIWindowsRegKey.ACCESS_READ);
	var clientName = reg.readStringValue('');
	reg.close();
	
	reg.open(Components.interfaces.nsIWindowsRegKey.ROOT_KEY_LOCAL_MACHINE, 'SOFTWARE\\Clients\\Mail\\' + clientName + '\\shell\\open\\command', Components.interfaces.nsIWindowsRegKey.ACCESS_READ);
	var command = reg.readStringValue('').trim().match(/[^\s"]+|"([^"]*)"/g).map(arg => arg.replace(/^"(.*)"$/, '$1'));
	reg.close();
	
	var file = Components.classes['@mozilla.org/file/local;1'].createInstance(Components.interfaces.nsIFile);
	file.initWithPath(command[0]);
	var process = Components.classes['@mozilla.org/process/util;1'].createInstance(Components.interfaces.nsIProcess);
	process.init(file);
	command.splice(0, 1);
	process.run(false, command, command.length);
}

function openRadio() {
	openUILinkIn('', getBoolPref('browser.search.openintab') ? 'tab' : 'current', null, null);
}

function openNetscape() {
	openUILinkIn('http://home.netscape.com/bookmark/7_0/tstart.html', getBoolPref('browser.search.openintab') ? 'tab' : 'current', null, null);
}
