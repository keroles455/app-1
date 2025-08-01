import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RouterLinkActive } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs/operators';


// انا استخدمت ال ai  عشان اكتب الجزء دا من الكود
// انا استخدمت ال ai  عشان اكتب الجزء دا من الكود
// انا استخدمت ال ai  عشان اكتب الجزء دا من الكود
// انا استخدمت ال ai  عشان اكتب الجزء دا من الكود
// انا استخدمت ال ai  عشان اكتب الجزء دا من الكود
// انا استخدمت ال ai  عشان اكتب الجزء دا من الكود
@Component({
  selector: 'app-navbar',
  imports: [RouterLink , RouterLinkActive ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  title = 'My Angular App';
    constructor(
  private titleService: Title,
  private router: Router,
  private activatedRoute: ActivatedRoute
) {}

ngOnInit() {
  this.router.events
    .pipe(
      filter(event => event instanceof NavigationEnd),
      map(() => {
        let route = this.activatedRoute;
        while (route.firstChild) {
          route = route.firstChild;
        }
        return route;
      }),
      map(route => {
        if (route.outlet === 'primary') {
          return route.snapshot.data['title'] || this.router.url.split('/').pop();
        }
        return '';
      })
    )
    .subscribe((title: string) => {
      if (title) {
        this.titleService.setTitle(title);
      }
    });
}


}
