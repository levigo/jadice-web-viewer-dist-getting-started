import {enableProdMode, provideZoneChangeDetection} from "@angular/core";
import {platformBrowser} from "@angular/platform-browser";
import {AppModule} from "./root/app.module";
import {environment} from "./environments/environment";
import {preloadPrecursor} from "@levigo/webtoolkit-ng-client";

// Turn this on to test the client server scenario, and without the proxy.conf.json, the connection should now work too.
// environment.production = true;

if (environment.production) {
    enableProdMode();
}

// Change this mechanism in your production code
const backendServerUrl = "http://localhost:8080";

const serverURL = environment.production ? backendServerUrl : window.location.origin + "/api";

// Set this variable for other API calls.
(window as any).jwvServer = serverURL;

preloadPrecursor({serverURL}).then(() => {
    platformBrowser().bootstrapModule(AppModule, {applicationProviders: [provideZoneChangeDetection()]})
        .catch(err => console.error(err));
});
