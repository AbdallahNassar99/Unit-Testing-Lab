import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HeroServiceForLab } from './hero.lab.service';
import { Ihero } from '../../models/ihero';
import { provideZonelessChangeDetection } from '@angular/core';

describe("hero service http tests:", () => {

  let service: HeroServiceForLab;
  let http: HttpTestingController;
  const url = 'http://localhost:3000/heroes';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [HeroServiceForLab, provideZonelessChangeDetection()]
    });
    service = TestBed.inject(HeroServiceForLab);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it("should return heroes list", () => {
    const mock: Ihero[] = [
      { id: 1, name: 'A', strength: 1 },
      { id: 2, name: 'B', strength: 2 }
    ];

    service.getHeroes().subscribe(res => {
      expect(res).toEqual(mock);
      expect(res.length).toBe(2);
    });

    const req = http.expectOne(url);
    expect(req.request.method).toBe('GET');
    req.flush(mock);
  });

  it("should update a hero", () => {
    const hero: Ihero = { id: 3, name: 'Updated', strength: 9 };

    service.updateHero(hero).subscribe(res => expect(res).toEqual(hero));

    const req = http.expectOne(url);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(hero);
    req.flush(hero);
  });

});
