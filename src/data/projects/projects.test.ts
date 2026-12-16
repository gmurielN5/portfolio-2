import { existsSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { projects } from './projects';

describe('projects', () => {
    it('has unique titles', () => {
        const titles = projects.map((p) => p.title);
        expect(new Set(titles).size).toBe(titles.length);
    });

    it.each(projects)('$title has a screenshot in public/', ({ image }) => {
        expect(existsSync(join(process.cwd(), 'public', image))).toBe(true);
    });

    it.each(projects)('$title links over https', ({ link, repo }) => {
        expect(link).toMatch(/^https:\/\//);
        if (repo) expect(repo).toMatch(/^https:\/\/github\.com\//);
    });

    it.each(projects)('$title has a description, services and a stack', (project) => {
        expect(project.description.trim()).not.toBe('');
        expect(project.services.length).toBeGreaterThan(0);
        expect(project.stack.length).toBeGreaterThan(0);
    });
});
