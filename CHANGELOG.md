# Changelog

## 1.0.0 (2026-06-16)


### Features

* add delete functionality for components and countermeasures. Note that we have decided not to delete threats because of compliance implications. Fixes issue [#56](https://github.com/BhavyaB19/precogly/issues/56) ([2a75c32](https://github.com/BhavyaB19/precogly/commit/2a75c32692a91855c289e8a90521eb190644787a))
* add delete functionality for components, threats and countermeasures ([2a9dedf](https://github.com/BhavyaB19/precogly/commit/2a9dedf14d68cecc40fef422de4f9652b5036d02))
* add due date, external ticket URL, and comment log to countermeasures; implement risk register with auto-populate and kanban view ([d055ad2](https://github.com/BhavyaB19/precogly/commit/d055ad20ab887aa6976b40ee4ba28646079ee0b1))
* add due date, external ticket URL, and comment log to countermeasures; implement risk register with auto-populate and kanban view ([cb5c150](https://github.com/BhavyaB19/precogly/commit/cb5c1500f2bea81a9d5e08f9ff8e9378057b78b5))
* **auth:** add show/hide password toggle to login and signup forms ([51cc11e](https://github.com/BhavyaB19/precogly/commit/51cc11e38d9e592955880aa868b892fec93dc594))
* **auth:** add show/hide password toggle to login and signup forms ([b8dbd9e](https://github.com/BhavyaB19/precogly/commit/b8dbd9e2a6e69231a2a60a17caf6d23f5c194d20))
* **pentests:** add Scope sub-tab to Pentests workspace tab ([cf54537](https://github.com/BhavyaB19/precogly/commit/cf545371e491c90deb5bf1061154f492ec8102c3))
* **reports:** add CSV and Word export to report view ([dde639f](https://github.com/BhavyaB19/precogly/commit/dde639f676ea7df184022983751b0463638e3fd9))
* **reports:** add CSV and Word export to report view ([34e5a53](https://github.com/BhavyaB19/precogly/commit/34e5a53229606adec57e8f03711623518dcdb620)), closes [#8](https://github.com/BhavyaB19/precogly/issues/8)


### Bug Fixes

* 12 - library packs can now be removed from threat models and added back in ([ce3c357](https://github.com/BhavyaB19/precogly/commit/ce3c357d250958d68b5e1c56f8c2f08ea6d2bdbc))
* 23 - data flow threats no longer auto-populated from unrelated library packs ([d1e60b9](https://github.com/BhavyaB19/precogly/commit/d1e60b9fb1539701e18dd3e3da915d4a25ee1b59))
* 24: return success=False when pack version mismatch is detected sync_all_packs_from_source no longer silently reports success when an on-disk pack has a different version than the DB. ([8347fb4](https://github.com/BhavyaB19/precogly/commit/8347fb40d1e6250514243106f260a6ecc650d5de))
* 25: reject string-list format in components-threats.yaml at validation time ([ad8620d](https://github.com/BhavyaB19/precogly/commit/ad8620d0400bfc963b9c99608bc45fc615e0279d))
* 88; simplify pack directory structure and improve libraries UI ([23a8dd3](https://github.com/BhavyaB19/precogly/commit/23a8dd3ebebca7c0728a4e4bacb7e420f784eeae))
* add security_team bypass to dashboard stats view ([03ca2b5](https://github.com/BhavyaB19/precogly/commit/03ca2b5a6da7ef9961ec2ce41d3359d59b856b24))
* add security_team bypass to dashboard stats view ([f081404](https://github.com/BhavyaB19/precogly/commit/f081404038b0d3e2dbde9dc212973f53de649261))
* **auth:** use JWT for password change and validate current password ([1a62316](https://github.com/BhavyaB19/precogly/commit/1a62316fd2756ea98c1f7ba093f9ed97887d4d43))
* center toolbar ([0e78973](https://github.com/BhavyaB19/precogly/commit/0e78973c14f0b2202bf32dc02e84839806095487))
* generate threats for existing components/flows on ([7d0361f](https://github.com/BhavyaB19/precogly/commit/7d0361f0152f4cf6baef85a41d48c5a765bf2bc6))
* include business_unit_label in organization list API response ([a0f149c](https://github.com/BhavyaB19/precogly/commit/a0f149c814038655ca1e58a4e7d56e09a672891a))
* include business_unit_label in organization list API response ([5a68e49](https://github.com/BhavyaB19/precogly/commit/5a68e49973a75fdf0dc353ecd0a407b154e8780f))
* New elements appear in the middle of the screen ([7ffdb3a](https://github.com/BhavyaB19/precogly/commit/7ffdb3ab82a363155f9f94b445856c285c179659))
* **packs:** resolve BCI-Mini validation errors ([b754fa2](https://github.com/BhavyaB19/precogly/commit/b754fa232b489df3b8a87c01ed6a8f3f2f694dd8))
* **packs:** resolve BCI-Mini validation errors ([473387a](https://github.com/BhavyaB19/precogly/commit/473387aa9aceb26b73085f8406cd77f93c2b3f45))
* provider parsing + component matching + UI fallback ([c36ea32](https://github.com/BhavyaB19/precogly/commit/c36ea32a65f834294ed4f6e56b019b29589c5782)), closes [#19](https://github.com/BhavyaB19/precogly/issues/19)
* remove delete functionality for threats ([4bf20ea](https://github.com/BhavyaB19/precogly/commit/4bf20eaf341a4764bb754cd0bef3bc70d3fafb0a))
* **risks:** remove auto-populate feature from risk register ([#124](https://github.com/BhavyaB19/precogly/issues/124)) ([6740dac](https://github.com/BhavyaB19/precogly/commit/6740dac0cec082733e2c6abdb2ab378131e29d83))
* **team-management:** prevent invite-link overflow in modal ([#30](https://github.com/BhavyaB19/precogly/issues/30)) ([7579e84](https://github.com/BhavyaB19/precogly/commit/7579e841b55a7816da3491863d8feb2d7a0c77d9))
* **team-management:** prevent invite-link overflow in modal ([#30](https://github.com/BhavyaB19/precogly/issues/30)) ([64ffc8c](https://github.com/BhavyaB19/precogly/commit/64ffc8c7c85fe41d3281bffffefa4887512f71d9))
* **team-management:** propagate min-w-0 through dialog chain + break-all on URL ([ad2bcee](https://github.com/BhavyaB19/precogly/commit/ad2bcee1d7a163b1afc663042ba80aac06cae695))
* **threats:** replace nested &lt;button&gt; with &lt;div&gt; in ComponentTreeItem ([8f8e536](https://github.com/BhavyaB19/precogly/commit/8f8e536ad144e74b5eca631d5660f23736532bcc))
* update seed command pack path from demo to threat-libraries ([#66](https://github.com/BhavyaB19/precogly/issues/66)) ([526846b](https://github.com/BhavyaB19/precogly/commit/526846b25712482aed26492da52c13fddc8ba11a))
* update seed command pack path from demo to threat-libraries ([#66](https://github.com/BhavyaB19/precogly/issues/66)) ([9d94934](https://github.com/BhavyaB19/precogly/commit/9d94934ffb5e8ddd204523adfcfc7c7557f47520))
* validate owning_team belongs to same org on threat model creation ([f04895f](https://github.com/BhavyaB19/precogly/commit/f04895feb88f206588823bfa01ef271abbdde3bf))
* validate owning_team belongs to same org on threat model creation ([0d56097](https://github.com/BhavyaB19/precogly/commit/0d5609700147cc0b99830be0ceb15c73e4ff2fb4))
* validate owning_team org match on threat model update ([0ae0f7a](https://github.com/BhavyaB19/precogly/commit/0ae0f7ae94cd803448b3554fcb3cccb538a146ff))
* validate owning_team org match on threat model update ([9150156](https://github.com/BhavyaB19/precogly/commit/9150156caea3f58b489cab93355f4af004369693))


### Performance Improvements

* replace recursive pack scan with O(1) path-based lookup ([7b0cd9c](https://github.com/BhavyaB19/precogly/commit/7b0cd9ce55b6dd726b607ac22d9b87a64d18be13))

## [0.2.0](https://github.com/precogly/precogly/compare/v0.1.0...v0.2.0) (2026-05-26)

### Features

* Add delete functionality for components and countermeasures in Threat Analysis view ([#79](https://github.com/precogly/precogly/pull/79))
* Add actor and attacker impact fields to threat records ([#70](https://github.com/precogly/precogly/pull/70))
* Add show/hide password toggle on login and signup forms ([#64](https://github.com/precogly/precogly/pull/64))
* Add threat model import/export with ThreatPersona/ThreatSource models and round-trip fidelity ([#86](https://github.com/precogly/precogly/pull/86))
* Add cross-framework requirement mappings for compliance overlays ([#50](https://github.com/precogly/precogly/pull/50))
* Improve threat model completion status indicators ([#84](https://github.com/precogly/precogly/pull/84))
* Allow threat library import without compliance packs ([#98](https://github.com/precogly/precogly/pull/98))
* Add schema_version field to pack.yaml with validation ([#95](https://github.com/precogly/precogly/pull/95))

### Bug Fixes

* Generate threats for existing components/flows on re-sync and recalculate risks on orphan deletion ([#63](https://github.com/precogly/precogly/pull/63))
* Refresh compliance overlay instances after pack update ([#60](https://github.com/precogly/precogly/pull/60))
* Allow library packs to be removed and re-added to threat models ([#57](https://github.com/precogly/precogly/pull/57))
* Prevent data flow threats from auto-populating from unrelated library packs ([#46](https://github.com/precogly/precogly/pull/46))
* Filter threat picker by component's library ([#55](https://github.com/precogly/precogly/pull/55))
* Fix taxonomy pack slug mismatch ([#65](https://github.com/precogly/precogly/pull/65))
* Reject string-list format in components-threats.yaml at validation time ([#74](https://github.com/precogly/precogly/pull/74))
* Return success=False when pack version mismatch is detected ([#73](https://github.com/precogly/precogly/pull/73))
* Fix provider parsing, component matching, and UI fallback ([#48](https://github.com/precogly/precogly/pull/48))
* Fix form field overflow in modals ([#35](https://github.com/precogly/precogly/pull/35))
* Fix forgot password element positioning ([#36](https://github.com/precogly/precogly/pull/36))
* Fix npm audit vulnerabilities ([#62](https://github.com/precogly/precogly/pull/62))
* Fix tsconfig baseUrl deprecation ([#67](https://github.com/precogly/precogly/pull/67))
* Improve validation and bubble up messages to frontend ([#78](https://github.com/precogly/precogly/pull/78))
* Unify component category enums and control_type values across stack ([#87](https://github.com/precogly/precogly/pull/87))

### Architecture / Performance

* Simplify pack resolution — use filesystem as source of truth with O(1) path-based lookup ([#47](https://github.com/precogly/precogly/pull/47), [#54](https://github.com/precogly/precogly/pull/54))
* Simplify pack directory structure and improve libraries UI ([#89](https://github.com/precogly/precogly/pull/89))

### DevOps

* Add CI workflow for PR checks — pytest and tsc ([#90](https://github.com/precogly/precogly/pull/90), [#91](https://github.com/precogly/precogly/pull/91))
* Enable branch protection on main with required reviews and status checks
* Add release-please workflow for automated releases ([#93](https://github.com/precogly/precogly/pull/93))
* Reconcile version numbers across frontend, backend, and docs ([#92](https://github.com/precogly/precogly/pull/92))

### Documentation

* Add recipes section with IEC 62443 and EU banking recipes ([#44](https://github.com/precogly/precogly/pull/44))
* Add CONTRIBUTING.md ([#42](https://github.com/precogly/precogly/pull/42), [#49](https://github.com/precogly/precogly/pull/49))
* Add docs for threat model import/export ([#68](https://github.com/precogly/precogly/pull/68))
* Add docs for multiple DFD creation ([#76](https://github.com/precogly/precogly/pull/76))
* Update README with OWASP affiliation ([#71](https://github.com/precogly/precogly/pull/71))
* Add Discord link to README ([#85](https://github.com/precogly/precogly/pull/85))

## [0.1.0](https://github.com/precogly/precogly/releases/tag/v0.1.0) (2026-04-28)

Initial public release of Precogly.

### Features

* Core threat modeling workflow
* DFD editor with nested components, trust zones, and trust boundaries
* Library packs (AWS, Azure, GCP)
* Threat analysis and reporting
* Import and export TM-BOM style JSON files
* Collaborative workspaces with roles and permissions
* Compliance mapping (DORA, CRA, ASVS, NIST CSF, SOC 2)
* Reference image support
* REST API with OpenAPI documentation
