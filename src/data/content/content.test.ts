import { describe, expect, it } from 'vitest';

import { about, contact, hero, site } from './content';

describe('site', () => {
    it('has nav links that also work away from the home page', () => {
        const hrefs = [site.nav.home, ...site.nav.links.map((l) => l.href)];
        for (const href of hrefs) expect(href).toMatch(/^\/#/);
    });
});

describe('hero', () => {
    it('uses an accent word that appears in the headline', () => {
        expect(hero.headline.lines.flat()).toContain(hero.headline.accent);
    });

    it('has unique headline words, since they are used as React keys', () => {
        const words = hero.headline.lines.flat();
        expect(new Set(words).size).toBe(words.length);
    });

    it('has tech words for the loader and the 3D clouds', () => {
        expect(hero.words.length).toBeGreaterThan(0);
    });
});

describe('about', () => {
    it('has a heading and an intro', () => {
        expect(about.heading.lead.trim()).not.toBe('');
        expect(about.heading.rest.trim()).not.toBe('');
        expect(about.intro.trim()).not.toBe('');
    });

    it('has facts with unique titles and a body each', () => {
        const titles = about.facts.map((f) => f.title);
        expect(new Set(titles).size).toBe(titles.length);
        for (const fact of about.facts) expect(fact.body.trim()).not.toBe('');
    });
});

describe('contact', () => {
    it('has a label and a validation message for every form field', () => {
        const fields = Object.keys(contact.form.fields).sort();
        expect(Object.keys(contact.messages.validation).sort()).toEqual(fields);
    });
});
