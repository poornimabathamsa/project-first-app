import { Routes } from '@angular/router';
import { App } from './app';
import { Dashboard } from './dashboard/dashboard';
import { Registration } from './registration/registration';
import { About } from './about/about';
export const routes: Routes =
    [{ path: '', component: Registration },
    { path: 'Dashboard', component: Dashboard },
    { path: 'about', component: About },
    { path: '**', redirectTo: '' } // fallback


    ]

