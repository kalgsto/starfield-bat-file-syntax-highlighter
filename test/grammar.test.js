const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const rootDir = path.join(__dirname, '..');
const pkgRaw = fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8');
const grammarRaw = fs.readFileSync(path.join(rootDir, 'starfield-batch.tmLanguage.json'), 'utf8');
const pkg = JSON.parse(pkgRaw);
const grammar = JSON.parse(grammarRaw);

function globToRegex(glob) {
    const pattern = glob.replace(/\*\*\/|\*|[.+^${}()|[\]\\]/g, token => {
        if (token === '**/') return '(?:.*/)?';
        if (token === '*') return '[^/]*';
        return `\\${token}`;
    });
    return new RegExp(`^${pattern}$`, 'i');
}

test('package.json and TextMate grammar parse cleanly without raw.githubusercontent.com', () => {
    assert.equal(pkgRaw.includes('raw.githubusercontent.com'), false);
    assert.equal(grammarRaw.includes('raw.githubusercontent.com'), false);
    assert.equal(pkg.version, '1.0.1');
    assert.equal(pkg.license, 'MIT');
    assert.equal(grammar.scopeName, 'source.starfield-batch');
});

test('all TextMate grammar regexes compile and ref-commands precedes commands', () => {
    const includes = grammar.patterns.map(p => p.include);
    const refIdx = includes.indexOf('#ref-commands');
    const cmdIdx = includes.indexOf('#commands');
    assert.ok(refIdx !== -1, 'Expected #ref-commands in patterns');
    assert.ok(cmdIdx !== -1, 'Expected #commands in patterns');
    assert.ok(refIdx < cmdIdx, 'Expected #ref-commands before #commands');

    for (const [name, rule] of Object.entries(grammar.repository)) {
        if (rule.match) {
            assert.doesNotThrow(() => new RegExp(rule.match), `Rule ${name} match failed to compile`);
        }
        if (rule.begin) {
            assert.doesNotThrow(() => new RegExp(rule.begin), `Rule ${name} begin failed to compile`);
        }
        if (rule.end) {
            assert.doesNotThrow(() => new RegExp(rule.end), `Rule ${name} end failed to compile`);
        }
        if (Array.isArray(rule.patterns)) {
            for (const sub of rule.patterns) {
                if (sub.match) {
                    assert.doesNotThrow(() => new RegExp(sub.match), `Subrule in ${name} failed to compile`);
                }
            }
        }
    }
});

test('grammar rules capture FormID ref targets, named commands, INI settings, and comments', () => {
    const refRe = new RegExp(grammar.repository['ref-commands'].match);
    const cmdRe = new RegExp(grammar.repository.commands.match);
    const iniRe = new RegExp(grammar.repository['ini-settings'].match);
    const commentRe = new RegExp(grammar.repository.comments.match);

    const m1 = refRe.exec('00000014.additem 0000000F 5000');
    assert.ok(m1);
    assert.equal(m1[1], '00000014');
    assert.equal(m1[2], 'additem');

    const m2 = refRe.exec('14.modav carryweight 500');
    assert.ok(m2);
    assert.equal(m2[1], '14');
    assert.equal(m2[2], 'modav');

    const m3 = refRe.exec('FF001A2B.disable');
    assert.ok(m3);
    assert.equal(m3[1], 'FF001A2B');
    assert.equal(m3[2], 'disable');

    const m4 = refRe.exec('  0xFE000801.moveto player');
    assert.ok(m4);
    assert.equal(m4[1], '0xFE000801');
    assert.equal(m4[2], 'moveto');

    assert.equal(refRe.exec('player.additem 0000000F 100'), null);

    const c1 = cmdRe.exec('player.additem 0000000F 100');
    assert.ok(c1);
    assert.equal(c1[1], 'player');
    assert.equal(c1[2], 'additem');

    const iniMatch = iniRe.exec('setgs fJumpHeightMin 120');
    assert.ok(iniMatch);
    assert.equal(iniMatch[0], 'fJumpHeightMin');

    assert.ok(commentRe.test('; comment line'));
    assert.ok(commentRe.test('  # hash comment line'));
    assert.ok(commentRe.test('player.additem 0000000F 100 ; inline comment'));
});

test('activation triggers match Steam/Xbox batch roots and reject AppData/Local/Starfield/Plugins.txt', () => {
    const lang = pkg.contributes.languages[0];
    assert.ok(lang.extensions.includes('.sfbat'));

    const matchers = lang.filenamePatterns.map(globToRegex);
    const matchesAny = filePath => matchers.some(re => re.test(filePath));

    assert.equal(matchesAny('D:/SteamLibrary/steamapps/common/Starfield/follower.txt'), true);
    assert.equal(matchesAny('D:/SteamLibrary/steamapps/common/Starfield/bats/setup.txt'), true);
    assert.equal(matchesAny('D:/XboxGames/Starfield/Content/cheat.txt'), true);
    assert.equal(matchesAny('D:/Mods/Starfield/bats/test.txt'), true);
    assert.equal(matchesAny('D:/Scripts/starfield-bats/items.txt'), true);

    assert.equal(matchesAny('AppData/Local/Starfield/Plugins.txt'), false);
    assert.equal(matchesAny('AppData/Local/Starfield/ContentCatalog.txt'), false);
    assert.equal(matchesAny('Documents/My Games/Starfield/StarfieldCustom.txt'), false);

    const firstLineRe = new RegExp(lang.firstLine);
    assert.equal(firstLineRe.test('; starfield console batch'), true);
    assert.equal(firstLineRe.test('# SFBAT setup'), true);
    assert.equal(firstLineRe.test('; Console Batch'), true);
    assert.equal(firstLineRe.test('# This file is used by Starfield'), false);
});
