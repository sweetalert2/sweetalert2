# [11.28.0](https://github.com/sweetalert2/sweetalert2/compare/v11.27.2...v11.28.0) (2027-01-01)


### Bug Fixes

* keep the order of numeric swal-input-option values ([#3005](https://github.com/sweetalert2/sweetalert2/issues/3005)) ([0c6e406](https://github.com/sweetalert2/sweetalert2/commit/0c6e406f4c1b353e305f8f6e63ed049c732b3edf))


### Features

* redesign modals ([#3001](https://github.com/sweetalert2/sweetalert2/issues/3001)) ([5a13853](https://github.com/sweetalert2/sweetalert2/commit/5a13853bedfc77c6424e01b41e39b66188cf066f))

## [11.27.2](https://github.com/sweetalert2/sweetalert2/compare/v11.27.1...v11.27.2) (2026-12-31)


### Bug Fixes

* accept parentheses, non-ASCII letters and localhost in the URL validator ([#3002](https://github.com/sweetalert2/sweetalert2/issues/3002)) ([a4abcc5](https://github.com/sweetalert2/sweetalert2/commit/a4abcc5af640e934fda10e54e758a07f5651e9bf))

## [11.27.1](https://github.com/sweetalert2/sweetalert2/compare/v11.27.0...v11.27.1) (2026-12-30)


### Bug Fixes

* keep the popup open when showValidationMessage() is called inside preDeny ([#2998](https://github.com/sweetalert2/sweetalert2/issues/2998)) ([c4caa8a](https://github.com/sweetalert2/sweetalert2/commit/c4caa8a85a25f36c39756307de91aae52a16f1d0))
* show the actual range value when opening a popup ([#2999](https://github.com/sweetalert2/sweetalert2/issues/2999)) ([636f46e](https://github.com/sweetalert2/sweetalert2/commit/636f46e093efa4f803259804774f23d4c2f857ca))

# [11.27.0](https://github.com/sweetalert2/sweetalert2/compare/v11.26.43...v11.27.0) (2026-12-29)


### Features

* redesign toasts and their animations ([#2997](https://github.com/sweetalert2/sweetalert2/issues/2997)) ([35d16e0](https://github.com/sweetalert2/sweetalert2/commit/35d16e002fe41b84fb74dd5e663ff0669e012d94))

## [11.26.43](https://github.com/sweetalert2/sweetalert2/compare/v11.26.42...v11.26.43) (2026-12-29)


### Bug Fixes

* restore focus after a modal, a toast and another modal ([#2996](https://github.com/sweetalert2/sweetalert2/issues/2996)) ([1614375](https://github.com/sweetalert2/sweetalert2/commit/16143757c13fc0fd0e023625dd53c2b39a0317cc))
* restore focus when a toast is opened right after the modal ([#2991](https://github.com/sweetalert2/sweetalert2/issues/2991)) ([e4fc679](https://github.com/sweetalert2/sweetalert2/commit/e4fc679608d79dd766f5a83cfe158c1db84b6a2d))

## [11.26.42](https://github.com/sweetalert2/sweetalert2/compare/v11.26.41...v11.26.42) (2026-12-28)


### Bug Fixes

* hide the validation message when a radio is checked ([#2990](https://github.com/sweetalert2/sweetalert2/issues/2990)) ([0c7604d](https://github.com/sweetalert2/sweetalert2/commit/0c7604d7ff95bfea8e267e0e39d2d0c3b3e586b4))

## [11.26.41](https://github.com/sweetalert2/sweetalert2/compare/v11.26.40...v11.26.41) (2026-12-28)


### Bug Fixes

* accept uppercase scheme and host in the default URL validator ([#2992](https://github.com/sweetalert2/sweetalert2/issues/2992)) ([d316990](https://github.com/sweetalert2/sweetalert2/commit/d3169909318a1736ea1cca081ffea667c6270dcb))
* keep the string values of grow and backdrop in templates ([#2993](https://github.com/sweetalert2/sweetalert2/issues/2993)) ([21483f3](https://github.com/sweetalert2/sweetalert2/commit/21483f34c782d0b268044e8aa6d6c7f8ba4cdc96))
* replace the old content when updating it with an HTMLElement ([#2994](https://github.com/sweetalert2/sweetalert2/issues/2994)) ([e03235f](https://github.com/sweetalert2/sweetalert2/commit/e03235f53f75885747d45ed5131d0a70a15fb181))

## [11.26.40](https://github.com/sweetalert2/sweetalert2/compare/v11.26.39...v11.26.40) (2026-12-27)


### Bug Fixes

* select the option with value 0 when inputValue is 0 ([#2988](https://github.com/sweetalert2/sweetalert2/issues/2988)) ([b55922c](https://github.com/sweetalert2/sweetalert2/commit/b55922c4bf190cc44d756c0146ea0e67ace75159))

## [11.26.39](https://github.com/sweetalert2/sweetalert2/compare/v11.26.38...v11.26.39) (2026-12-27)


### Bug Fixes

* respect the buttons set by Swal.update() when clicking on a toast ([#2984](https://github.com/sweetalert2/sweetalert2/issues/2984)) ([36a0d4d](https://github.com/sweetalert2/sweetalert2/commit/36a0d4df0062ffc88f1f68740ec8ed32f674bd0b))

## [11.26.38](https://github.com/sweetalert2/sweetalert2/compare/v11.26.37...v11.26.38) (2026-12-27)


### Bug Fixes

* keep the input as it is on Swal.update() ([#2975](https://github.com/sweetalert2/sweetalert2/issues/2975)) ([d282c67](https://github.com/sweetalert2/sweetalert2/commit/d282c67f41b5b2b0d388cfdd979bf56453858ab3))
* keep toasts with topLayer in the top layer ([#2986](https://github.com/sweetalert2/sweetalert2/issues/2986)) ([f8aa286](https://github.com/sweetalert2/sweetalert2/commit/f8aa286c2d8dab05234df459d15a8ad2f0fc39aa))

## [11.26.37](https://github.com/sweetalert2/sweetalert2/compare/v11.26.36...v11.26.37) (2026-12-27)


### Bug Fixes

* hide the loader if the inputOptions promise is rejected ([#2982](https://github.com/sweetalert2/sweetalert2/issues/2982)) ([24a96b1](https://github.com/sweetalert2/sweetalert2/commit/24a96b192b0ca5e310a0741d9a43e7cbfb1b4956))

## [11.26.36](https://github.com/sweetalert2/sweetalert2/compare/v11.26.35...v11.26.36) (2026-12-27)


### Bug Fixes

* drag in the right direction after a popup in RTL mode ([#2983](https://github.com/sweetalert2/sweetalert2/issues/2983)) ([4555e46](https://github.com/sweetalert2/sweetalert2/commit/4555e4688a6d8a8c34c183a0de077193cdd13659))

## [11.26.35](https://github.com/sweetalert2/sweetalert2/compare/v11.26.34...v11.26.35) (2026-12-26)


### Bug Fixes

* let await and then() catch the errors of preConfirm and preDeny ([#2977](https://github.com/sweetalert2/sweetalert2/issues/2977)) ([4210e46](https://github.com/sweetalert2/sweetalert2/commit/4210e467d8d0d1e44dd29d1a67faf1426a759c4b))
* reject the promise if inputValidator fails ([#2976](https://github.com/sweetalert2/sweetalert2/issues/2976)) ([f8fc57a](https://github.com/sweetalert2/sweetalert2/commit/f8fc57a1465533b8eedd48b3fca54d8c9b163b2e))

## [11.26.34](https://github.com/sweetalert2/sweetalert2/compare/v11.26.33...v11.26.34) (2026-12-26)


### Bug Fixes

* ignore the inputValidator result if the popup was closed ([#2974](https://github.com/sweetalert2/sweetalert2/issues/2974)) ([7956e34](https://github.com/sweetalert2/sweetalert2/commit/7956e3449cbee1fa879dffd453cf0eef77a0b97d))

## [11.26.33](https://github.com/sweetalert2/sweetalert2/compare/v11.26.32...v11.26.33) (2026-12-25)


### Bug Fixes

* let customClass override the default styles of toasts ([#2972](https://github.com/sweetalert2/sweetalert2/issues/2972)) ([a0fd0ec](https://github.com/sweetalert2/sweetalert2/commit/a0fd0ecba81c76673b32367b2a65fbe114c19bd5))

## [11.26.32](https://github.com/sweetalert2/sweetalert2/compare/v11.26.31...v11.26.32) (2026-12-25)


### Bug Fixes

* keep the page interactive behind a tall popup with backdrop: false in iOS ([#2969](https://github.com/sweetalert2/sweetalert2/issues/2969)) ([043b6f6](https://github.com/sweetalert2/sweetalert2/commit/043b6f6fa9ba7d9e75f947eb79f9a551b7106bae))

## [11.26.31](https://github.com/sweetalert2/sweetalert2/compare/v11.26.30...v11.26.31) (2026-12-25)


### Bug Fixes

* do not add a new color scheme listener for each popup with an icon ([#2965](https://github.com/sweetalert2/sweetalert2/issues/2965)) ([90f65c5](https://github.com/sweetalert2/sweetalert2/commit/90f65c5e9a2ea4b03de52d59fdd09e5cafb50bd9))

## [11.26.30](https://github.com/sweetalert2/sweetalert2/compare/v11.26.29...v11.26.30) (2026-12-25)


### Bug Fixes

* render select inputOptions and inputPlaceholder as text to prevent XSS ([#2963](https://github.com/sweetalert2/sweetalert2/issues/2963)) ([00db02d](https://github.com/sweetalert2/sweetalert2/commit/00db02d7fd1f693d9dd93f127d46110dfc1f82af))

## [11.26.29](https://github.com/sweetalert2/sweetalert2/compare/v11.26.28...v11.26.29) (2026-12-23)


### Bug Fixes

* let Swal.off() remove a handler added with Swal.once() ([#2961](https://github.com/sweetalert2/sweetalert2/issues/2961)) ([48b3ad6](https://github.com/sweetalert2/sweetalert2/commit/48b3ad65ad67937db3f6babffa22cb4f3f66811d))
* let Swal.off() remove all registrations of a handler ([#2962](https://github.com/sweetalert2/sweetalert2/issues/2962)) ([86b0e14](https://github.com/sweetalert2/sweetalert2/commit/86b0e14eecd288fb0902e77d6c2fdc1b4c9249e2))
* respect allowOutsideClick and allowEscapeKey set by Swal.update() ([#2960](https://github.com/sweetalert2/sweetalert2/issues/2960)) ([fbab039](https://github.com/sweetalert2/sweetalert2/commit/fbab0391693ed2ba35a12c6c664476d000e0655d))

## [11.26.28](https://github.com/sweetalert2/sweetalert2/compare/v11.26.27...v11.26.28) (2026-12-14)


### Bug Fixes

* do not skip the global event handler that follows a .once() handler ([#2957](https://github.com/sweetalert2/sweetalert2/issues/2957)) ([7afaab1](https://github.com/sweetalert2/sweetalert2/commit/7afaab18b144c85f3d150d2c763ccf7654330636))

## [11.26.27](https://github.com/sweetalert2/sweetalert2/compare/v11.26.26...v11.26.27) (2026-12-13)


### Bug Fixes

* **types:** align Swal.update options with the runtime allowlist ([#2956](https://github.com/sweetalert2/sweetalert2/issues/2956)) ([f38064c](https://github.com/sweetalert2/sweetalert2/commit/f38064cd719c8f29897f41cfbb2af8cb165c37a2))

## [11.26.26](https://github.com/sweetalert2/sweetalert2/compare/v11.26.25...v11.26.26) (2026-11-24)


### Bug Fixes

* do not animate timer progress bar when a stopped timer is increased ([#2953](https://github.com/sweetalert2/sweetalert2/issues/2953)) ([19d22e0](https://github.com/sweetalert2/sweetalert2/commit/19d22e07ad8ec9b374717e9aeaab6b2ff157845e))

## [11.26.25](https://github.com/sweetalert2/sweetalert2/compare/v11.26.24...v11.26.25) (2026-05-23)


### Bug Fixes

* icon animation in Firefox ([#2945](https://github.com/sweetalert2/sweetalert2/issues/2945)) ([8a01895](https://github.com/sweetalert2/sweetalert2/commit/8a01895cf0b531b42f52279d0b70e897da0ba40e))

## [11.26.24](https://github.com/sweetalert2/sweetalert2/compare/v11.26.23...v11.26.24) (2026-03-20)


### Bug Fixes

* Tab navigation with iframe in Firefox ([#2933](https://github.com/sweetalert2/sweetalert2/issues/2933)) ([2b997bb](https://github.com/sweetalert2/sweetalert2/commit/2b997bbedcd7cf8a62b815fa76db81a1c94fd1ee))

## [11.26.23](https://github.com/sweetalert2/sweetalert2/compare/v11.26.22...v11.26.23) (2026-03-16)


### Bug Fixes

* simplify unnecessarily complex code ([#2930](https://github.com/sweetalert2/sweetalert2/issues/2930)) ([369b9b1](https://github.com/sweetalert2/sweetalert2/commit/369b9b165cd6f6579fb98c43459ecc69cfa5b12b))

## [11.26.22](https://github.com/sweetalert2/sweetalert2/compare/v11.26.21...v11.26.22) (2026-03-08)


### Bug Fixes

* workaround scrolling of tall popup with backdrop: false in iOS ([#2925](https://github.com/sweetalert2/sweetalert2/issues/2925)) ([59d194d](https://github.com/sweetalert2/sweetalert2/commit/59d194d45628b2ef1ca8abdb05a9b8286382a94b))

## [11.26.21](https://github.com/sweetalert2/sweetalert2/compare/v11.26.20...v11.26.21) (2026-02-28)


### Bug Fixes

* preserve focus set inside preConfirm/preDeny ([#2922](https://github.com/sweetalert2/sweetalert2/issues/2922)) ([09485a6](https://github.com/sweetalert2/sweetalert2/commit/09485a6792fba158ee8f3da0d62de01bea666357))

## [11.26.20](https://github.com/sweetalert2/sweetalert2/compare/v11.26.19...v11.26.20) (2026-02-20)


### Bug Fixes

* preserve focus across disableButtons/hideLoading cycle ([#2916](https://github.com/sweetalert2/sweetalert2/issues/2916)) ([8de9630](https://github.com/sweetalert2/sweetalert2/commit/8de9630dcee71e1e90a59024e3507caee3000722))

## [11.26.19](https://github.com/sweetalert2/sweetalert2/compare/v11.26.18...v11.26.19) (2026-02-19)


### Bug Fixes

* allowEnterKey should focus popup so Esc will work ([#2915](https://github.com/sweetalert2/sweetalert2/issues/2915)) ([5f7a514](https://github.com/sweetalert2/sweetalert2/commit/5f7a514f6b1d12e52a74b4d3f0284aa63b253419))

## [11.26.18](https://github.com/sweetalert2/sweetalert2/compare/v11.26.17...v11.26.18) (2026-02-02)


### Bug Fixes

* types in argsToParams.js ([#2912](https://github.com/sweetalert2/sweetalert2/issues/2912)) ([11e6344](https://github.com/sweetalert2/sweetalert2/commit/11e63448396da1cc6260cfbb4b5e61d754e01453))

## [11.26.17](https://github.com/sweetalert2/sweetalert2/compare/v11.26.16...v11.26.17) (2025-12-22)


### Bug Fixes

* add last strict type and enable TypeScript strict mode ([#2904](https://github.com/sweetalert2/sweetalert2/issues/2904)) ([201c0f6](https://github.com/sweetalert2/sweetalert2/commit/201c0f68b81519643c07316e42fb7221fc052acb))

## [11.26.16](https://github.com/sweetalert2/sweetalert2/compare/v11.26.15...v11.26.16) (2025-12-21)


### Bug Fixes

* strict types in 6 core files ([#2903](https://github.com/sweetalert2/sweetalert2/issues/2903)) ([330e879](https://github.com/sweetalert2/sweetalert2/commit/330e879704f850ee2219b92ca3160d8e7d253bf2))

## [11.26.15](https://github.com/sweetalert2/sweetalert2/compare/v11.26.14...v11.26.15) (2025-12-21)


### Bug Fixes

* strict types in core modules ([#2902](https://github.com/sweetalert2/sweetalert2/issues/2902)) ([a43f5f9](https://github.com/sweetalert2/sweetalert2/commit/a43f5f9e0e8ce6913b573bbfab5114d6a5b65e97))

## [11.26.14](https://github.com/sweetalert2/sweetalert2/compare/v11.26.13...v11.26.14) (2025-12-21)


### Bug Fixes

* strict types in DOM and template utilities ([#2901](https://github.com/sweetalert2/sweetalert2/issues/2901)) ([71167cd](https://github.com/sweetalert2/sweetalert2/commit/71167cda9b15b2a66c54e10439ba772779cf15b9))

## [11.26.13](https://github.com/sweetalert2/sweetalert2/compare/v11.26.12...v11.26.13) (2025-12-21)


### Bug Fixes

* strict types in renderInput.js ([#2900](https://github.com/sweetalert2/sweetalert2/issues/2900)) ([0b279a3](https://github.com/sweetalert2/sweetalert2/commit/0b279a362a5353198463b5d54fbf86eaa6c5d9fe))

## [11.26.12](https://github.com/sweetalert2/sweetalert2/compare/v11.26.11...v11.26.12) (2025-12-20)


### Bug Fixes

* strict types in iosFix, EventEmitter, and draggable utils ([#2898](https://github.com/sweetalert2/sweetalert2/issues/2898)) ([de40d05](https://github.com/sweetalert2/sweetalert2/commit/de40d050e2f3b0c6e126f02b118807544f6cca88))
* strict types in openPopup.js ([#2897](https://github.com/sweetalert2/sweetalert2/issues/2897)) ([ce23587](https://github.com/sweetalert2/sweetalert2/commit/ce2358771ed5b9ff588faf766e0ad967f078d719))

## [11.26.11](https://github.com/sweetalert2/sweetalert2/compare/v11.26.10...v11.26.11) (2025-12-20)


### Bug Fixes

* remove unnecessary `|| this` fallback in buttons-handlers.js ([#2896](https://github.com/sweetalert2/sweetalert2/issues/2896)) ([6cb382d](https://github.com/sweetalert2/sweetalert2/commit/6cb382db9526596b78838e5a23fcef24ed8642e7))

## [11.26.10](https://github.com/sweetalert2/sweetalert2/compare/v11.26.9...v11.26.10) (2025-12-13)


### Bug Fixes

* try node lts ([4ba4ce2](https://github.com/sweetalert2/sweetalert2/commit/4ba4ce29938078194c7bc6bc0a8c2277efe8a3d9))

## [11.26.9](https://github.com/sweetalert2/sweetalert2/compare/v11.26.8...v11.26.9) (2025-12-13)


### Bug Fixes

* stop using semantic-release/changelog ([2e11ae5](https://github.com/sweetalert2/sweetalert2/commit/2e11ae581f99920ca8592e142c41dca85649cde5))
* try secrets.GITHUB_TOKEN ([bc0b46e](https://github.com/sweetalert2/sweetalert2/commit/bc0b46ec34d3a67e9d41a4d079d35e1ded3289e8))
* use npx semantic-release (directly, without action) ([0f9c4d2](https://github.com/sweetalert2/sweetalert2/commit/0f9c4d249d7e459264eb181da04e27a4d22ebc2b))

## [11.26.8](https://github.com/sweetalert2/sweetalert2/compare/v11.26.7...v11.26.8) (2025-12-13)


### Bug Fixes

* disable tests for now ([83a65fb](https://github.com/sweetalert2/sweetalert2/commit/83a65fb074b06e87725e09ba8c257dae1be148c0))

## [11.26.7](https://github.com/sweetalert2/sweetalert2/compare/v11.26.6...v11.26.7) (2025-12-13)


### Bug Fixes

* add permission for PRs ([9b70c48](https://github.com/sweetalert2/sweetalert2/commit/9b70c486bca10915789d7b80ca9c3f0bb753bce2))

## [11.26.6](https://github.com/sweetalert2/sweetalert2/compare/v11.26.5...v11.26.6) (2025-12-13)


### Bug Fixes

* add permission for issues ([744cfd4](https://github.com/sweetalert2/sweetalert2/commit/744cfd449721a97b8a680a7fa8c48b1c23ef1d63))

## [11.26.5](https://github.com/sweetalert2/sweetalert2/compare/v11.26.4...v11.26.5) (2025-12-13)


### Bug Fixes

* add AGENTS.md ([f093780](https://github.com/sweetalert2/sweetalert2/commit/f09378020107dfedd327af86ec244e385528510d))
* add missing permissiong for trusted publishing ([8307543](https://github.com/sweetalert2/sweetalert2/commit/8307543348bde8f4870fb65b4998b188d88326c7))
* upgrade semantic-release-action to v6 (for trusted publishing) ([3acf7de](https://github.com/sweetalert2/sweetalert2/commit/3acf7deacb4643822d01829794a188463473c317))

## [11.26.4](https://github.com/sweetalert2/sweetalert2/compare/v11.26.3...v11.26.4) (2025-12-06)


### Bug Fixes

* draggable in RTL ([#2888](https://github.com/sweetalert2/sweetalert2/issues/2888)) ([879ec39](https://github.com/sweetalert2/sweetalert2/commit/879ec3943c7c2a36f993aefe4006bac0bcd9fe5f))

## [11.26.3](https://github.com/sweetalert2/sweetalert2/compare/v11.26.2...v11.26.3) (2025-10-17)


### Bug Fixes

* Swal.DismissReason type ([#2884](https://github.com/sweetalert2/sweetalert2/issues/2884)) ([b7f5ab6](https://github.com/sweetalert2/sweetalert2/commit/b7f5ab6be837e7ed43cb48adf7fbe904643ee24a))

## [11.26.2](https://github.com/sweetalert2/sweetalert2/compare/v11.26.1...v11.26.2) (2025-10-12)


### Bug Fixes

* DismissReason type, ESLint warnings ([#2882](https://github.com/sweetalert2/sweetalert2/issues/2882)) ([c5af0cf](https://github.com/sweetalert2/sweetalert2/commit/c5af0cf40e5e1c81d9f2d91ae6ee3e7541d33c77))

## [11.26.1](https://github.com/sweetalert2/sweetalert2/compare/v11.26.0...v11.26.1) (2025-10-10)


### Bug Fixes

* backdrop blinking when a new swal is opened right after another one ([#2880](https://github.com/sweetalert2/sweetalert2/issues/2880)) ([767548e](https://github.com/sweetalert2/sweetalert2/commit/767548e921caccbf95dbd931f3793dfa57048eae))

# [11.26.0](https://github.com/sweetalert2/sweetalert2/compare/v11.25.1...v11.26.0) (2025-10-10)


### Features

* add Bootstrap 5 theme ([#2879](https://github.com/sweetalert2/sweetalert2/issues/2879)) ([0368db4](https://github.com/sweetalert2/sweetalert2/commit/0368db438ebb852650efdae78926292875c5d553))

## [11.25.1](https://github.com/sweetalert2/sweetalert2/compare/v11.25.0...v11.25.1) (2025-10-09)


### Bug Fixes

* replace $swal2-outline-color SCSS variable with literal value ([#2878](https://github.com/sweetalert2/sweetalert2/issues/2878)) ([7a63dad](https://github.com/sweetalert2/sweetalert2/commit/7a63dadd896228c8e7f6fbf33e1e9bc7702736af))

# [11.25.0](https://github.com/sweetalert2/sweetalert2/compare/v11.24.1...v11.25.0) (2025-10-08)


### Features

* add Material UI theme ([#2876](https://github.com/sweetalert2/sweetalert2/issues/2876)) ([14c1392](https://github.com/sweetalert2/sweetalert2/commit/14c1392da3769fa9e1f1fef28a678ae8c4590659))

## [11.24.1](https://github.com/sweetalert2/sweetalert2/compare/v11.24.0...v11.24.1) (2025-10-07)


### Bug Fixes

* make swal-show and swal-hide animations less fancy ([#2875](https://github.com/sweetalert2/sweetalert2/issues/2875)) ([98288c1](https://github.com/sweetalert2/sweetalert2/commit/98288c1cf0a483d387cb568e7942492c5644cbe8))

# [11.24.0](https://github.com/sweetalert2/sweetalert2/compare/v11.23.0...v11.24.0) (2025-10-06)


### Features

* add bootstrap-4 theme ([#2874](https://github.com/sweetalert2/sweetalert2/issues/2874)) ([8fdd6aa](https://github.com/sweetalert2/sweetalert2/commit/8fdd6aa24b12ed5d7833b0b66a33a322f34924bb))

# [11.23.0](https://github.com/sweetalert2/sweetalert2/compare/v11.22.4...v11.23.0) (2025-09-04)


### Features

* replace deprecated word-wrap with overflow-wrap ([2667a49](https://github.com/sweetalert2/sweetalert2/commit/2667a49f423a86015224a4010422bc7ed3208b16))

## [11.22.4](https://github.com/sweetalert2/sweetalert2/compare/v11.22.3...v11.22.4) (2025-08-14)


### Bug Fixes

* remove protestware ([#2847](https://github.com/sweetalert2/sweetalert2/issues/2847)) ([be65518](https://github.com/sweetalert2/sweetalert2/commit/be65518580110645f1506ce0ddb92a3ad3cc60fd))

## [11.22.3](https://github.com/sweetalert2/sweetalert2/compare/v11.22.2...v11.22.3) (2025-08-08)


### Bug Fixes

* timer progressbar color for dark theme ([#2844](https://github.com/sweetalert2/sweetalert2/issues/2844)) ([54bdd47](https://github.com/sweetalert2/sweetalert2/commit/54bdd47f4a888fcaf886a13118ffe11b987ea6af))

## [11.22.2](https://github.com/sweetalert2/sweetalert2/compare/v11.22.1...v11.22.2) (2025-06-29)


### Bug Fixes

* simplify success icon when animation: false ([#2836](https://github.com/sweetalert2/sweetalert2/issues/2836)) ([affbbf5](https://github.com/sweetalert2/sweetalert2/commit/affbbf5c22cb2ba345c363c4c62717d052a774ff))

## [11.22.1](https://github.com/sweetalert2/sweetalert2/compare/v11.22.0...v11.22.1) (2025-06-23)


### Bug Fixes

* always prevent default esc when swal is shown ([#2834](https://github.com/sweetalert2/sweetalert2/issues/2834)) ([4782601](https://github.com/sweetalert2/sweetalert2/commit/478260131fcb253cbb91a674313f1395bd1739e6))

# [11.22.0](https://github.com/sweetalert2/sweetalert2/compare/v11.21.2...v11.22.0) (2025-05-25)


### Features

* add Bulma theme ([#2829](https://github.com/sweetalert2/sweetalert2/issues/2829)) ([355b2bc](https://github.com/sweetalert2/sweetalert2/commit/355b2bcbbd4928154dfb8503746ac63626bb6681))

## [11.21.2](https://github.com/sweetalert2/sweetalert2/compare/v11.21.1...v11.21.2) (2025-05-18)


### Bug Fixes

* **theming:** use color-mix for buttons darkening ([#2825](https://github.com/sweetalert2/sweetalert2/issues/2825)) ([57d12b6](https://github.com/sweetalert2/sweetalert2/commit/57d12b6e5841377dac68387d6077b2d9b6b97b31))

## [11.21.1](https://github.com/sweetalert2/sweetalert2/compare/v11.21.0...v11.21.1) (2025-05-16)


### Bug Fixes

* **ios:** scrollable elements inside html container ([#2824](https://github.com/sweetalert2/sweetalert2/issues/2824)) ([137ff9d](https://github.com/sweetalert2/sweetalert2/commit/137ff9da423ce96d716f648f8b5099d4b2fc441d))

# [11.21.0](https://github.com/sweetalert2/sweetalert2/compare/v11.20.0...v11.21.0) (2025-05-04)


### Features

* add minimal theme ([#2821](https://github.com/sweetalert2/sweetalert2/issues/2821)) ([a98a063](https://github.com/sweetalert2/sweetalert2/commit/a98a0630456a68654be770226eb9d40973437ed6))

# [11.20.0](https://github.com/sweetalert2/sweetalert2/compare/v11.19.1...v11.20.0) (2025-05-03)


### Features

* add topLayer param to utilize browsers' top layer API ([#2820](https://github.com/sweetalert2/sweetalert2/issues/2820)) ([003902a](https://github.com/sweetalert2/sweetalert2/commit/003902aa324699f0a751abeaa89b3cbe11ac9821))

## [11.19.1](https://github.com/sweetalert2/sweetalert2/compare/v11.19.0...v11.19.1) (2025-04-15)


### Bug Fixes

* shift+tab when a popup is focused ([#2815](https://github.com/sweetalert2/sweetalert2/issues/2815)) ([f68b60e](https://github.com/sweetalert2/sweetalert2/commit/f68b60e9fefd713b2b50ec15b94d5577fdced1ae))

# [11.19.0](https://github.com/sweetalert2/sweetalert2/compare/v11.18.0...v11.19.0) (2025-04-15)


### Features

* match outline color with custom button colors ([#2814](https://github.com/sweetalert2/sweetalert2/issues/2814)) ([62fb3fc](https://github.com/sweetalert2/sweetalert2/commit/62fb3fc8eaaacf5931a5d541003f479cb992f6d0))

# [11.18.0](https://github.com/sweetalert2/sweetalert2/compare/v11.17.2...v11.18.0) (2025-04-14)


### Features

* add embed-iframe theme ([#2813](https://github.com/sweetalert2/sweetalert2/issues/2813)) ([f455b5f](https://github.com/sweetalert2/sweetalert2/commit/f455b5f93291f07c30fd1557f0a35497ea6b7592))

## [11.17.2](https://github.com/sweetalert2/sweetalert2/compare/v11.17.1...v11.17.2) (2025-02-16)


### Bug Fixes

* **types:** allow theme update ([4b8c4e2](https://github.com/sweetalert2/sweetalert2/commit/4b8c4e2d1ee01dae36870a01fbb3067615bd5d35))

## [11.17.1](https://github.com/sweetalert2/sweetalert2/compare/v11.17.0...v11.17.1) (2025-02-16)


### Bug Fixes

* **types:** allow borderless theme ([8618e53](https://github.com/sweetalert2/sweetalert2/commit/8618e539acb8fc1a65aeb9f2c95fa4c8f0f0926f))

# [11.17.0](https://github.com/sweetalert2/sweetalert2/compare/v11.16.1...v11.17.0) (2025-02-16)


### Features

* add borderless theme ([#2800](https://github.com/sweetalert2/sweetalert2/issues/2800)) ([31bc364](https://github.com/sweetalert2/sweetalert2/commit/31bc364be19e3f57ae84bafcb14296f8e9984af3))

## [11.16.1](https://github.com/sweetalert2/sweetalert2/compare/v11.16.0...v11.16.1) (2025-02-14)


### Bug Fixes

* toast background color fixed to white in dark theme ([#2798](https://github.com/sweetalert2/sweetalert2/issues/2798)) ([33e248b](https://github.com/sweetalert2/sweetalert2/commit/33e248b25546d9ec6db0ac8f13b379f19e9721cd))

# [11.16.0](https://github.com/sweetalert2/sweetalert2/compare/v11.15.10...v11.16.0) (2025-02-08)


### Features

* add built-in light/dark/auto themes ([#2796](https://github.com/sweetalert2/sweetalert2/issues/2796)) ([3f64e05](https://github.com/sweetalert2/sweetalert2/commit/3f64e0584c276f56e631a957fc56ae4c74214224))

## [11.15.10](https://github.com/sweetalert2/sweetalert2/compare/v11.15.9...v11.15.10) (2025-01-03)


### Bug Fixes

* **kiss:** get rid of sass:color ([ef5ff13](https://github.com/sweetalert2/sweetalert2/commit/ef5ff132d65ed824be09cdce7538e29c4b364bda))

## [11.15.9](https://github.com/sweetalert2/sweetalert2/compare/v11.15.8...v11.15.9) (2025-01-02)


### Bug Fixes

* **styles:** stop using sass:math, add $swal2-icon-border-width scss variable ([d0bf711](https://github.com/sweetalert2/sweetalert2/commit/d0bf7115e4e21dc8ce3df0740ea73b20463e9543))

## [11.15.8](https://github.com/sweetalert2/sweetalert2/compare/v11.15.7...v11.15.8) (2025-01-02)


### Bug Fixes

* toast styles ([4dc809d](https://github.com/sweetalert2/sweetalert2/commit/4dc809dde42c83d96255ddcd9814eff39dc3d95a))

## [11.15.7](https://github.com/sweetalert2/sweetalert2/compare/v11.15.6...v11.15.7) (2025-01-02)


### Bug Fixes

* style for toast icons ([812d6c5](https://github.com/sweetalert2/sweetalert2/commit/812d6c57b2cd22cd89857671979b8e6046376edd)), closes [#2792](https://github.com/sweetalert2/sweetalert2/issues/2792)

## [11.15.6](https://github.com/sweetalert2/sweetalert2/compare/v11.15.5...v11.15.6) (2025-01-02)


### Bug Fixes

* get rid of SCSS mixins, one file for styles is what I need ([#2791](https://github.com/sweetalert2/sweetalert2/issues/2791)) ([5e72a29](https://github.com/sweetalert2/sweetalert2/commit/5e72a29a1395c4d58d4cc0759cb6aa530ac390dc))

## [11.15.5](https://github.com/sweetalert2/sweetalert2/compare/v11.15.4...v11.15.5) (2025-01-01)


### Bug Fixes

* revert "stop using deprecated sass imports ([#2790](https://github.com/sweetalert2/sweetalert2/issues/2790))" ([dd97316](https://github.com/sweetalert2/sweetalert2/commit/dd97316de67a71b719255481d0c5c730a0eea65d))

## [11.15.4](https://github.com/sweetalert2/sweetalert2/compare/v11.15.3...v11.15.4) (2025-01-01)


### Bug Fixes

* stop using deprecated sass imports ([#2790](https://github.com/sweetalert2/sweetalert2/issues/2790)) ([c5cc516](https://github.com/sweetalert2/sweetalert2/commit/c5cc5160848986f0a95a631c79e949c6d1a846f9))

## [11.15.3](https://github.com/sweetalert2/sweetalert2/compare/v11.15.2...v11.15.3) (2024-12-21)


### Bug Fixes

* styles specificity for html container ([1104474](https://github.com/sweetalert2/sweetalert2/commit/11044749830e36846190ff87030dd5a58d835fb8))

## [11.15.2](https://github.com/sweetalert2/sweetalert2/compare/v11.15.1...v11.15.2) (2024-12-17)


### Bug Fixes

* draggable cursor ([#2788](https://github.com/sweetalert2/sweetalert2/issues/2788)) ([b561301](https://github.com/sweetalert2/sweetalert2/commit/b561301ecc025cd4bd2fef807b1c06711246d23b))

## [11.15.1](https://github.com/sweetalert2/sweetalert2/compare/v11.15.0...v11.15.1) (2024-12-16)


### Bug Fixes

* dragging cursor ([#2787](https://github.com/sweetalert2/sweetalert2/issues/2787)) ([1926b76](https://github.com/sweetalert2/sweetalert2/commit/1926b76ead2ce2e721420281ffe2229f7e34d3da))

# [11.15.0](https://github.com/sweetalert2/sweetalert2/compare/v11.14.5...v11.15.0) (2024-12-14)


### Features

* add draggable param ([#2786](https://github.com/sweetalert2/sweetalert2/issues/2786)) ([eb86a66](https://github.com/sweetalert2/sweetalert2/commit/eb86a660f999f2373d5b685a8c9900050b17468e))

## [11.14.5](https://github.com/sweetalert2/sweetalert2/compare/v11.14.4...v11.14.5) (2024-11-04)


### Bug Fixes

* add types to close.js ([e5956d8](https://github.com/sweetalert2/sweetalert2/commit/e5956d85ac460cdefd93e5520d7977546e48c0d7))

## [11.14.4](https://github.com/sweetalert2/sweetalert2/compare/v11.14.3...v11.14.4) (2024-10-20)


### Bug Fixes

* get rid of sass/mixins ([#2774](https://github.com/sweetalert2/sweetalert2/issues/2774)) ([e79ddb0](https://github.com/sweetalert2/sweetalert2/commit/e79ddb091170498f19a408c97136d3d994ee08e3))

## [11.14.3](https://github.com/sweetalert2/sweetalert2/compare/v11.14.2...v11.14.3) (2024-10-12)


### Bug Fixes

* handle `transitionend` together with `animationend` ([#2773](https://github.com/sweetalert2/sweetalert2/issues/2773)) ([3441fc5](https://github.com/sweetalert2/sweetalert2/commit/3441fc5c64f207bcd5afebdd0a266dcc5f009c13))

## [11.14.2](https://github.com/sweetalert2/sweetalert2/compare/v11.14.1...v11.14.2) (2024-10-07)


### Bug Fixes

* use animationend event ([#2770](https://github.com/sweetalert2/sweetalert2/issues/2770)) ([c510323](https://github.com/sweetalert2/sweetalert2/commit/c51032360ca9cff448ca7375001f604df1061982))

## [11.14.1](https://github.com/sweetalert2/sweetalert2/compare/v11.14.0...v11.14.1) (2024-09-21)


### Bug Fixes

* avoid using deprecated sass lighten function ([#2767](https://github.com/sweetalert2/sweetalert2/issues/2767)) ([eb16ab3](https://github.com/sweetalert2/sweetalert2/commit/eb16ab318f92eda4e3c8e994c4df8a44e2bd9e52))

# [11.14.0](https://github.com/sweetalert2/sweetalert2/compare/v11.13.3...v11.14.0) (2024-09-09)


### Features

* add global events `.on()` `.off()` `.once()` ([#2763](https://github.com/sweetalert2/sweetalert2/issues/2763)) ([60dabc1](https://github.com/sweetalert2/sweetalert2/commit/60dabc13a790fc04c624b70bc1e6c6ca01386151))

## [11.13.3](https://github.com/sweetalert2/sweetalert2/compare/v11.13.2...v11.13.3) (2024-09-07)


### Bug Fixes

* checkbox label = inputPlaceholder || inputLabel ([#2761](https://github.com/sweetalert2/sweetalert2/issues/2761)) ([e783864](https://github.com/sweetalert2/sweetalert2/commit/e78386406bad7d703b1e4db3d0c078f7bcb029aa))

## [11.13.2](https://github.com/sweetalert2/sweetalert2/compare/v11.13.1...v11.13.2) (2024-09-04)


### Bug Fixes

* add transform-optional-chaining and transform-class-properties babel plugins to make webpack 4 happy ([55bdf07](https://github.com/sweetalert2/sweetalert2/commit/55bdf07152a5aa147ed00787d1079fb618bee9fc)), closes [/github.com/sweetalert2/sweetalert2/pull/2759#issuecomment-2328739992](https://github.com//github.com/sweetalert2/sweetalert2/pull/2759/issues/issuecomment-2328739992)
* set babel browser targets to default targets ([#2759](https://github.com/sweetalert2/sweetalert2/issues/2759)) ([270baa7](https://github.com/sweetalert2/sweetalert2/commit/270baa7b0b02cb70b34bf7d4ca343e290aa2fd8f))

## [11.13.1](https://github.com/sweetalert2/sweetalert2/compare/v11.13.0...v11.13.1) (2024-09-03)


### Bug Fixes

* esm module export ([29082b5](https://github.com/sweetalert2/sweetalert2/commit/29082b54353abbb16a1161a2de2211587f6428a6))

# [11.13.0](https://github.com/sweetalert2/sweetalert2/compare/v11.12.4...v11.13.0) (2024-09-03)


### Features

* publish .esm.js ([#2757](https://github.com/sweetalert2/sweetalert2/issues/2757)) ([e6537e5](https://github.com/sweetalert2/sweetalert2/commit/e6537e5ed6a6309a2947f877002db60e47fc6978))

## [11.12.4](https://github.com/sweetalert2/sweetalert2/compare/v11.12.3...v11.12.4) (2024-08-01)


### Bug Fixes

* upgrade to slint 9 ([#2748](https://github.com/sweetalert2/sweetalert2/issues/2748)) ([6696b81](https://github.com/sweetalert2/sweetalert2/commit/6696b81f40584268c66025b0a57d444c087d5287))

## [11.12.3](https://github.com/sweetalert2/sweetalert2/compare/v11.12.2...v11.12.3) (2024-07-19)


### Bug Fixes

* strict types renderInput.js and getTemplateParams.js ([df6d0ed](https://github.com/sweetalert2/sweetalert2/commit/df6d0ed1ca1b6cbc947e5ef7cdb3bfdddf50ab67))

## [11.12.2](https://github.com/sweetalert2/sweetalert2/compare/v11.12.1...v11.12.2) (2024-07-05)


### Bug Fixes

* `customClass` for buttons ([#2741](https://github.com/sweetalert2/sweetalert2/issues/2741)) ([87201a0](https://github.com/sweetalert2/sweetalert2/commit/87201a06c351ed467280892828c731caf02477b1))

## [11.12.1](https://github.com/sweetalert2/sweetalert2/compare/v11.12.0...v11.12.1) (2024-06-28)


### Bug Fixes

* strict types domUtils.js ([42720b4](https://github.com/sweetalert2/sweetalert2/commit/42720b4369d00370fa2f3934520f1b013bb6f090))

# [11.12.0](https://github.com/sweetalert2/sweetalert2/compare/v11.11.1...v11.12.0) (2024-06-18)


### Bug Fixes

* **styles:** :focus -> :focus-visible for buttons ([#2733](https://github.com/sweetalert2/sweetalert2/issues/2733)) ([9be8249](https://github.com/sweetalert2/sweetalert2/commit/9be8249e518d0bc82d5171f5671c17c43288b25c))


### Features

* focus `[autofocus]` element in a popup ([#2736](https://github.com/sweetalert2/sweetalert2/issues/2736)) ([52fedf3](https://github.com/sweetalert2/sweetalert2/commit/52fedf32e7c393e2ac30fbd29a269a49e1f1c07c))

## [11.11.1](https://github.com/sweetalert2/sweetalert2/compare/v11.11.0...v11.11.1) (2024-06-05)


### Bug Fixes

* **types:** getSwalImage() ([e0e5e4c](https://github.com/sweetalert2/sweetalert2/commit/e0e5e4c4d806d2fe36b258926cf8f0f9a6177fd8))

# [11.11.0](https://github.com/sweetalert2/sweetalert2/compare/v11.10.8...v11.11.0) (2024-05-11)


### Features

* **types:** allow `undefined` as options ([#2728](https://github.com/sweetalert2/sweetalert2/issues/2728)) ([0d6f0ec](https://github.com/sweetalert2/sweetalert2/commit/0d6f0ecb253d7e4422e987a185648bee977310e1))

## [11.10.8](https://github.com/sweetalert2/sweetalert2/compare/v11.10.7...v11.10.8) (2024-04-17)


### Bug Fixes

* prevent popup content from being selected on double click on the container ([#2722](https://github.com/sweetalert2/sweetalert2/issues/2722)) ([7910325](https://github.com/sweetalert2/sweetalert2/commit/79103251ddbc664171cc6538320d57ca72a36a89))

## [11.10.7](https://github.com/sweetalert2/sweetalert2/compare/v11.10.6...v11.10.7) (2024-03-22)


### Bug Fixes

* improve performance by pulling querySelector out of the loop ([#2719](https://github.com/sweetalert2/sweetalert2/issues/2719)) ([9f94517](https://github.com/sweetalert2/sweetalert2/commit/9f9451789d1efab3f0dc5a7f841af0f17619b2f4))

## [11.10.6](https://github.com/sweetalert2/sweetalert2/compare/v11.10.5...v11.10.6) (2024-03-05)


### Bug Fixes

* allow single quotes in default email validator ([#2717](https://github.com/sweetalert2/sweetalert2/issues/2717)) ([e4b7a3a](https://github.com/sweetalert2/sweetalert2/commit/e4b7a3a9a19a5e9009dbe594022ab338ad5bb21c))

## [11.10.5](https://github.com/sweetalert2/sweetalert2/compare/v11.10.4...v11.10.5) (2024-02-05)


### Bug Fixes

* show the browser validation message for input ([#2704](https://github.com/sweetalert2/sweetalert2/issues/2704)) ([68d6d35](https://github.com/sweetalert2/sweetalert2/commit/68d6d35b3a285fe50ee0857966885fdc1368f0f8))

## [11.10.4](https://github.com/sweetalert2/sweetalert2/compare/v11.10.3...v11.10.4) (2024-01-23)


### Bug Fixes

* iconColor for success and error icons ([#2703](https://github.com/sweetalert2/sweetalert2/issues/2703)) ([ebb0c39](https://github.com/sweetalert2/sweetalert2/commit/ebb0c396adcde822b16c19fa08e98e4ccdc73000))

## [11.10.3](https://github.com/sweetalert2/sweetalert2/compare/v11.10.2...v11.10.3) (2024-01-11)


### Bug Fixes

* rm unnecessary transform styles on success icon ([69c2372](https://github.com/sweetalert2/sweetalert2/commit/69c237281563dad020af3bb0771d695ccf6aff14)), closes [#2698](https://github.com/sweetalert2/sweetalert2/issues/2698)

## [11.10.2](https://github.com/sweetalert2/sweetalert2/compare/v11.10.1...v11.10.2) (2023-12-27)


### Bug Fixes

* strict types domUtils.js ([3a963d4](https://github.com/sweetalert2/sweetalert2/commit/3a963d4dddd9bd00f6acdb9dd9803469532649dd))

## [11.10.1](https://github.com/sweetalert2/sweetalert2/compare/v11.10.0...v11.10.1) (2023-11-19)


### Bug Fixes

* resolve swal promise when its dismissed by another swal ([#2689](https://github.com/sweetalert2/sweetalert2/issues/2689)) ([0b4329b](https://github.com/sweetalert2/sweetalert2/commit/0b4329b334500419dff7a0b2c4268ad8e49d21c9))

# [11.10.0](https://github.com/sweetalert2/sweetalert2/compare/v11.9.1...v11.10.0) (2023-11-14)


### Features

* add animation: boolean param ([#2687](https://github.com/sweetalert2/sweetalert2/issues/2687)) ([048fc92](https://github.com/sweetalert2/sweetalert2/commit/048fc92280cfc7a42dbf58920f03fc2a2f09c922))

## [11.9.1](https://github.com/sweetalert2/sweetalert2/compare/v11.9.0...v11.9.1) (2023-11-14)


### Bug Fixes

* inputValidator + input: 'file' ([#2686](https://github.com/sweetalert2/sweetalert2/issues/2686)) ([25197ec](https://github.com/sweetalert2/sweetalert2/commit/25197ec6028d92a725c181a63b2cd8895a03dbe0))

# [11.9.0](https://github.com/sweetalert2/sweetalert2/compare/v11.8.0...v11.9.0) (2023-10-30)


### Features

* automatically show/hide title/content/footer when their innerHTML is changing ([#2680](https://github.com/sweetalert2/sweetalert2/issues/2680)) ([3339dea](https://github.com/sweetalert2/sweetalert2/commit/3339dea3407e6be0d09fde724f6162ad546fc73f))

# [11.8.0](https://github.com/sweetalert2/sweetalert2/compare/v11.7.32...v11.8.0) (2023-10-28)


### Features

* support input date, datetime-local, time, week, month, search ([#2679](https://github.com/sweetalert2/sweetalert2/issues/2679)) ([3fce8ac](https://github.com/sweetalert2/sweetalert2/commit/3fce8ac4a2ad8dbe85e55fdb3dc28c66707d43fc))

## [11.7.32](https://github.com/sweetalert2/sweetalert2/compare/v11.7.31...v11.7.32) (2023-10-06)


### Bug Fixes

* strict types popup-click-handler.js ([e5af701](https://github.com/sweetalert2/sweetalert2/commit/e5af701d8372e1327dc2f01d42d3fd8f27517dfd))

## [11.7.31](https://github.com/sweetalert2/sweetalert2/compare/v11.7.30...v11.7.31) (2023-09-26)


### Bug Fixes

* **types:** make bindClickHandler()'s param optional ([de5f162](https://github.com/sweetalert2/sweetalert2/commit/de5f1620773798e8416089cfcea207c42aa040f5))

## [11.7.30](https://github.com/sweetalert2/sweetalert2/compare/v11.7.29...v11.7.30) (2023-09-26)


### Bug Fixes

* **types:** add missing bindClickHandler() ([59a9613](https://github.com/sweetalert2/sweetalert2/commit/59a96132055e04e3e7085ffcdbe51590fba84c94))

## [11.7.29](https://github.com/sweetalert2/sweetalert2/compare/v11.7.28...v11.7.29) (2023-09-25)


### Bug Fixes

* **types:** allow imageUrl to be null ([6e7915f](https://github.com/sweetalert2/sweetalert2/commit/6e7915ff75912e24ccb3a7fca1bc215c51f318b1))
* **types:** allow returning false from inputValidator ([a3becd9](https://github.com/sweetalert2/sweetalert2/commit/a3becd99d1449c183b498f3015eb5c5bdd38ba44))
* **types:** allow target to be null ([82a40d5](https://github.com/sweetalert2/sweetalert2/commit/82a40d5e961f1b76773c5bd773525e41de15a172))

## [11.7.28](https://github.com/sweetalert2/sweetalert2/compare/v11.7.27...v11.7.28) (2023-09-14)


### Bug Fixes

* strict types keydown-handler.js ([1e39486](https://github.com/sweetalert2/sweetalert2/commit/1e394868bca417f9f2865d6b0b3ee138fb04bdc9))

## [11.7.27](https://github.com/sweetalert2/sweetalert2/compare/v11.7.26...v11.7.27) (2023-08-20)


### Bug Fixes

* **types:** inputValue type ([671fbc2](https://github.com/sweetalert2/sweetalert2/commit/671fbc22cc8ca45a7e60d65ab9ed8f3b3a9bce85))

## [11.7.26](https://github.com/sweetalert2/sweetalert2/compare/v11.7.25...v11.7.26) (2023-08-19)


### Bug Fixes

* refactor scrollbar files ([ae88c5e](https://github.com/sweetalert2/sweetalert2/commit/ae88c5e44598336c80baa862b746308554625510)), closes [#2663](https://github.com/sweetalert2/sweetalert2/issues/2663)

## [11.7.25](https://github.com/sweetalert2/sweetalert2/compare/v11.7.24...v11.7.25) (2023-08-18)


### Bug Fixes

* always adjust padding right when body has overflow-y: scroll ([#2665](https://github.com/sweetalert2/sweetalert2/issues/2665)) ([b0ec753](https://github.com/sweetalert2/sweetalert2/commit/b0ec7538a9100bd204e13ef1e89009c097143902))

## [11.7.24](https://github.com/sweetalert2/sweetalert2/compare/v11.7.23...v11.7.24) (2023-08-18)


### Bug Fixes

* do not adjust padding right when body has overflow-y: scroll ([#2664](https://github.com/sweetalert2/sweetalert2/issues/2664)) ([4d86677](https://github.com/sweetalert2/sweetalert2/commit/4d86677e1ea634735778bda300b0a9c5c7df9b08))

## [11.7.23](https://github.com/sweetalert2/sweetalert2/compare/v11.7.22...v11.7.23) (2023-08-15)


### Bug Fixes

* change footer's display flex -> block ([#2661](https://github.com/sweetalert2/sweetalert2/issues/2661)) ([c515e76](https://github.com/sweetalert2/sweetalert2/commit/c515e7664b3904a54aab79a43e58802e81f8bca2))

## [11.7.22](https://github.com/sweetalert2/sweetalert2/compare/v11.7.21...v11.7.22) (2023-08-10)


### Bug Fixes

* **types:** rm generic from SweetAlertOptions to make it easier to read ([c3bf4cc](https://github.com/sweetalert2/sweetalert2/commit/c3bf4cc17c5d14d9f65393a939137330865e677a))

## [11.7.21](https://github.com/sweetalert2/sweetalert2/compare/v11.7.20...v11.7.21) (2023-08-09)


### Bug Fixes

* **types:** add `SyncOrAsync` to `preConfirm` definition ([#2658](https://github.com/sweetalert2/sweetalert2/issues/2658)) ([98c3b5f](https://github.com/sweetalert2/sweetalert2/commit/98c3b5fb8141b286d51e6dde9b368f2dfd441a97))

## [11.7.20](https://github.com/sweetalert2/sweetalert2/compare/v11.7.19...v11.7.20) (2023-07-23)


### Bug Fixes

* inputValidator types ([#2656](https://github.com/sweetalert2/sweetalert2/issues/2656)) ([4dc7db8](https://github.com/sweetalert2/sweetalert2/commit/4dc7db84ac2739d71c261291f4d439414f2e905a))

## [11.7.19](https://github.com/sweetalert2/sweetalert2/compare/v11.7.18...v11.7.19) (2023-07-22)


### Bug Fixes

* rended iconHTML with icon: undefined ([83e8fe2](https://github.com/sweetalert2/sweetalert2/commit/83e8fe2b460ed8b63baae6be0348753a33b214c1))

## [11.7.18](https://github.com/sweetalert2/sweetalert2/compare/v11.7.17...v11.7.18) (2023-07-15)


### Bug Fixes

* check if texarea is still in document ([#2655](https://github.com/sweetalert2/sweetalert2/issues/2655)) ([6277fda](https://github.com/sweetalert2/sweetalert2/commit/6277fda672df3d14077d8d80fcb9c4630cb8e858))

## [11.7.17](https://github.com/sweetalert2/sweetalert2/compare/v11.7.16...v11.7.17) (2023-07-15)


### Bug Fixes

* when resizing textarea take params.width into consideration ([#2654](https://github.com/sweetalert2/sweetalert2/issues/2654)) ([98b34a1](https://github.com/sweetalert2/sweetalert2/commit/98b34a1b76c9c4031d9d14a0d2938bfc40968d17))

## [11.7.16](https://github.com/sweetalert2/sweetalert2/compare/v11.7.15...v11.7.16) (2023-07-11)


### Bug Fixes

* avoid using navigator.userAgent and navigator.platform ([#2650](https://github.com/sweetalert2/sweetalert2/issues/2650)) ([3039432](https://github.com/sweetalert2/sweetalert2/commit/3039432e9e44b68ca523c04aeb8286ec0b5d0d61))

## [11.7.15](https://github.com/sweetalert2/sweetalert2/compare/v11.7.14...v11.7.15) (2023-07-11)


### Bug Fixes

* rm addBottomPaddingForTallPopups, undo [#1993](https://github.com/sweetalert2/sweetalert2/issues/1993) ([#2649](https://github.com/sweetalert2/sweetalert2/issues/2649)) ([40752da](https://github.com/sweetalert2/sweetalert2/commit/40752da1924a88eb1eca0591b68d413fff45217b))

## [11.7.14](https://github.com/sweetalert2/sweetalert2/compare/v11.7.13...v11.7.14) (2023-07-11)


### Bug Fixes

* id attr on checkbox ([#2648](https://github.com/sweetalert2/sweetalert2/issues/2648)) ([f90064b](https://github.com/sweetalert2/sweetalert2/commit/f90064bebb5d6867559848a1a90969899d8e84a8))

## [11.7.13](https://github.com/sweetalert2/sweetalert2/compare/v11.7.12...v11.7.13) (2023-07-11)


### Bug Fixes

* Chrome audit violations ([#2647](https://github.com/sweetalert2/sweetalert2/issues/2647)) ([07e1e41](https://github.com/sweetalert2/sweetalert2/commit/07e1e41175c942a1fafc4c79148c927941f127a4))

## [11.7.12](https://github.com/sweetalert2/sweetalert2/compare/v11.7.11...v11.7.12) (2023-06-09)


### Bug Fixes

* allow icons outside of .swal2-container ([#2636](https://github.com/sweetalert2/sweetalert2/issues/2636)) ([ec56a1e](https://github.com/sweetalert2/sweetalert2/commit/ec56a1e01da5deb8c9bee289bd7f6538d91e9dd8))

## [11.7.11](https://github.com/sweetalert2/sweetalert2/compare/v11.7.10...v11.7.11) (2023-06-06)


### Bug Fixes

* strict types renderContent.js ([0de698e](https://github.com/sweetalert2/sweetalert2/commit/0de698e5ddcfc7732621f6b046ba116769dba23a))

## [11.7.10](https://github.com/sweetalert2/sweetalert2/compare/v11.7.9...v11.7.10) (2023-05-31)


### Bug Fixes

* disallow overriding styles by frameworks ([#2629](https://github.com/sweetalert2/sweetalert2/issues/2629)) ([b078f5b](https://github.com/sweetalert2/sweetalert2/commit/b078f5bbd8a0db84d1eb092cca567adf660be3fa))

## [11.7.9](https://github.com/sweetalert2/sweetalert2/compare/v11.7.8...v11.7.9) (2023-05-30)


### Bug Fixes

* styles specificity ([#2627](https://github.com/sweetalert2/sweetalert2/issues/2627)) ([7a2f526](https://github.com/sweetalert2/sweetalert2/commit/7a2f5262f3eda96514729b4d92c21c9cfd27c479))

## [11.7.8](https://github.com/sweetalert2/sweetalert2/compare/v11.7.7...v11.7.8) (2023-05-29)


### Bug Fixes

* webpack test output ([74137fd](https://github.com/sweetalert2/sweetalert2/commit/74137fd77cdbf3144f4663d49a0ca5926cc92337))

## [11.7.7](https://github.com/sweetalert2/sweetalert2/compare/v11.7.6...v11.7.7) (2023-05-29)


### Bug Fixes

* assign instance methods to prototype in a webpack4 compatible way (fixes [#2625](https://github.com/sweetalert2/sweetalert2/issues/2625)) ([f8942e8](https://github.com/sweetalert2/sweetalert2/commit/f8942e8e42e26b532158ce1b704107d02ad35d45))

## [11.7.6](https://github.com/sweetalert2/sweetalert2/compare/v11.7.5...v11.7.6) (2023-05-28)


### Bug Fixes

* types for SweetAlert class ([166077e](https://github.com/sweetalert2/sweetalert2/commit/166077ea3fc9e2174a262fa938d736813564c24e))

## [11.7.5](https://github.com/sweetalert2/sweetalert2/compare/v11.7.4...v11.7.5) (2023-05-04)


### Bug Fixes

* add types to mixin.js and enable-disable-elements.js ([#2605](https://github.com/sweetalert2/sweetalert2/issues/2605)) ([f77f418](https://github.com/sweetalert2/sweetalert2/commit/f77f41846e87dbc8848b48f82f3b3d5cfb1eedfb))

## [11.7.4](https://github.com/sweetalert2/sweetalert2/compare/v11.7.3...v11.7.4) (2023-05-04)


### Bug Fixes

* **styles:** set `$swal2-close-button-font-family` to monospace ([d4bef39](https://github.com/sweetalert2/sweetalert2/commit/d4bef3980cb236222e3a81ca1cf49f28db3ad5e1))

## [11.7.3](https://github.com/sweetalert2/sweetalert2/compare/v11.7.2...v11.7.3) (2023-02-28)


### Bug Fixes

* add types to fire.js ([#2603](https://github.com/sweetalert2/sweetalert2/issues/2603)) ([86a4753](https://github.com/sweetalert2/sweetalert2/commit/86a4753f9b4072539f78ee57206aa77e3ce86ae0))

## [11.7.2](https://github.com/sweetalert2/sweetalert2/compare/v11.7.1...v11.7.2) (2023-02-17)


### Bug Fixes

* add types to close.js ([#2576](https://github.com/sweetalert2/sweetalert2/issues/2576)) ([d2bd860](https://github.com/sweetalert2/sweetalert2/commit/d2bd860cd1767bca837a7cf90506a1aa900ad44c))

## [11.7.1](https://github.com/sweetalert2/sweetalert2/compare/v11.7.0...v11.7.1) (2023-01-24)


### Bug Fixes

* **types:** showLoading() ([#2595](https://github.com/sweetalert2/sweetalert2/issues/2595)) ([6b4aa39](https://github.com/sweetalert2/sweetalert2/commit/6b4aa39bec078d004d28009a6a51933193b862b9))

# [11.7.0](https://github.com/sweetalert2/sweetalert2/compare/v11.6.16...v11.7.0) (2023-01-11)


### Features

* add inputAutoFocus param ([#2581](https://github.com/sweetalert2/sweetalert2/issues/2581)) ([bcdb60c](https://github.com/sweetalert2/sweetalert2/commit/bcdb60c3a7e89846f74cff346004a28a2c0ea169))

## [11.6.16](https://github.com/sweetalert2/sweetalert2/compare/v11.6.15...v11.6.16) (2022-12-20)


### Bug Fixes

* remove innerParams from handleTab() and setFocus() ([#2570](https://github.com/sweetalert2/sweetalert2/issues/2570)) ([ac79cfc](https://github.com/sweetalert2/sweetalert2/commit/ac79cfc4b4a1f3a1e564f1fd353c520ba7a1ca3d))

## [11.6.15](https://github.com/sweetalert2/sweetalert2/compare/v11.6.14...v11.6.15) (2022-11-30)


### Bug Fixes

* types in keydown-handler.js ([51f05b0](https://github.com/sweetalert2/sweetalert2/commit/51f05b01b4a031eb666b0980f3faedb88b3cacb8))

## [11.6.14](https://github.com/sweetalert2/sweetalert2/compare/v11.6.13...v11.6.14) (2022-11-24)


### Bug Fixes

* disallow plugin usage for `.ru`, `.su`, and `.рф` domain zones ([#2567](https://github.com/sweetalert2/sweetalert2/issues/2567)) ([6d02e10](https://github.com/sweetalert2/sweetalert2/commit/6d02e1095e5d9db1dfa7f0708df6fa13a1b32be3))

## [11.6.13](https://github.com/sweetalert2/sweetalert2/compare/v11.6.12...v11.6.13) (2022-11-23)


### Bug Fixes

* remove unnecessary instanceMethods/progress-steps.js ([6b56c13](https://github.com/sweetalert2/sweetalert2/commit/6b56c13b3ad89e916311ad96000ae94cb95d78f2))

## [11.6.12](https://github.com/sweetalert2/sweetalert2/compare/v11.6.11...v11.6.12) (2022-11-23)


### Bug Fixes

* add types to update.js ([ad39471](https://github.com/sweetalert2/sweetalert2/commit/ad394715caf026b19831b473f3a831da0ea214cf))

## [11.6.11](https://github.com/sweetalert2/sweetalert2/compare/v11.6.10...v11.6.11) (2022-11-21)


### Bug Fixes

* add types to validation-message.js ([47a88ca](https://github.com/sweetalert2/sweetalert2/commit/47a88ca55c4aa4ffba61f2b2e732791ac08ec66f))

## [11.6.10](https://github.com/sweetalert2/sweetalert2/compare/v11.6.9...v11.6.10) (2022-11-20)


### Bug Fixes

* use zx for tools/*.mjs scripts ([48c422b](https://github.com/sweetalert2/sweetalert2/commit/48c422bce25d6951b58bb8a1a78a7857056fd50a))

## [11.6.9](https://github.com/sweetalert2/sweetalert2/compare/v11.6.8...v11.6.9) (2022-11-17)


### Bug Fixes

* add types to bindClickHandler.js ([c9db31a](https://github.com/sweetalert2/sweetalert2/commit/c9db31af70d5e7bcd36d46cc25df34cb21f85f1d))
* remove typesVersions ([dbf6e4d](https://github.com/sweetalert2/sweetalert2/commit/dbf6e4d7516111b369de63274bc48557b3e182f2))

## [11.6.8](https://github.com/sweetalert2/sweetalert2/compare/v11.6.7...v11.6.8) (2022-11-10)


### Bug Fixes

* types in domUtils.js ([eb8d96a](https://github.com/sweetalert2/sweetalert2/commit/eb8d96a5fde10fb5f77e576c60c54cced62c0be1))

## [11.6.7](https://github.com/sweetalert2/sweetalert2/compare/v11.6.6...v11.6.7) (2022-11-07)


### Bug Fixes

* support TS >= 4.0 ([#2548](https://github.com/sweetalert2/sweetalert2/issues/2548)) ([49c5abf](https://github.com/sweetalert2/sweetalert2/commit/49c5abf3da0f6a6f28765b406f911e3901e61ba0))

## [11.6.6](https://github.com/sweetalert2/sweetalert2/compare/v11.6.5...v11.6.6) (2022-11-06)


### Bug Fixes

* **types:** add CSSValueWithUnit type ([#2545](https://github.com/sweetalert2/sweetalert2/issues/2545)) ([34fff14](https://github.com/sweetalert2/sweetalert2/commit/34fff143962740ec440d2d6e228a19b62d1db26a))

## [11.6.5](https://github.com/sweetalert2/sweetalert2/compare/v11.6.4...v11.6.5) (2022-10-30)


### Bug Fixes

* toast pop up sizing based on message length ([#2540](https://github.com/sweetalert2/sweetalert2/issues/2540)) ([251ffea](https://github.com/sweetalert2/sweetalert2/commit/251ffea84b11ebdaf5b3af233a3a4539b8d80533))

## [11.6.4](https://github.com/sweetalert2/sweetalert2/compare/v11.6.3...v11.6.4) (2022-10-27)


### Bug Fixes

* use @rollup/plugin-terser ([19e858a](https://github.com/sweetalert2/sweetalert2/commit/19e858a16c9e7e87633220072bfffac648d4d7d4))

## [11.6.3](https://github.com/sweetalert2/sweetalert2/compare/v11.6.2...v11.6.3) (2022-10-27)


### Bug Fixes

* add types to getInput.js ([db5f910](https://github.com/sweetalert2/sweetalert2/commit/db5f9104b82a65dd97e3370da58960b237d325d3))

## [11.6.2](https://github.com/sweetalert2/sweetalert2/compare/v11.6.1...v11.6.2) (2022-10-24)


### Bug Fixes

* simplify dev environment by replacing Gulp with Vite ([#2537](https://github.com/sweetalert2/sweetalert2/issues/2537)) ([f6bc48a](https://github.com/sweetalert2/sweetalert2/commit/f6bc48aa087c64a98e3fda2c35b62a3e6a32d78a)), closes [#2536](https://github.com/sweetalert2/sweetalert2/issues/2536)

## [11.6.1](https://github.com/sweetalert2/sweetalert2/compare/v11.6.0...v11.6.1) (2022-10-21)


### Bug Fixes

* **types:** add getIconContent() ([#2530](https://github.com/sweetalert2/sweetalert2/issues/2530)) ([f7f8a7d](https://github.com/sweetalert2/sweetalert2/commit/f7f8a7de43623effa5e563401ad79efab1a39aa2))

# [11.6.0](https://github.com/sweetalert2/sweetalert2/compare/v11.5.2...v11.6.0) (2022-10-19)


### Features

* add getIconContent() method ([#2529](https://github.com/sweetalert2/sweetalert2/issues/2529)) ([6b6fa03](https://github.com/sweetalert2/sweetalert2/commit/6b6fa033d481f8d70d8c2aa2cbf1a7b0545aac9a))

## [11.5.2](https://github.com/sweetalert2/sweetalert2/compare/v11.5.1...v11.5.2) (2022-10-15)


### Bug Fixes

* should not throw console warning for `{ allowOutsideClick: true }` since default value of `backdrop` is `true` ([#2524](https://github.com/sweetalert2/sweetalert2/issues/2524)) ([a95871e](https://github.com/sweetalert2/sweetalert2/commit/a95871e136a9d64942a9b9435c54dd205d8737bf))

## [11.5.1](https://github.com/sweetalert2/sweetalert2/compare/v11.5.0...v11.5.1) (2022-10-11)


### Bug Fixes

* types in timer.js ([#2511](https://github.com/sweetalert2/sweetalert2/issues/2511)) ([be69abe](https://github.com/sweetalert2/sweetalert2/commit/be69abecaaeb320424340c66ae795c4564eed190))

# [11.5.0](https://github.com/sweetalert2/sweetalert2/compare/v11.4.38...v11.5.0) (2022-10-10)


### Features

* add ability to pass function as a template param ([#2519](https://github.com/sweetalert2/sweetalert2/issues/2519)) ([0a8d004](https://github.com/sweetalert2/sweetalert2/commit/0a8d004324b7adad8df7574cefe170aa63fd54b8))

## [11.4.38](https://github.com/sweetalert2/sweetalert2/compare/v11.4.37...v11.4.38) (2022-10-06)


### Bug Fixes

* template params when typeof default value is undefined or string ([#2517](https://github.com/sweetalert2/sweetalert2/issues/2517)) ([53ced8c](https://github.com/sweetalert2/sweetalert2/commit/53ced8c6db3337ea34dfbe28f9916d8fa9d896fd))

## [11.4.37](https://github.com/sweetalert2/sweetalert2/compare/v11.4.36...v11.4.37) (2022-10-02)


### Bug Fixes

* types in renderers ([#2501](https://github.com/sweetalert2/sweetalert2/issues/2501)) ([a4b79dd](https://github.com/sweetalert2/sweetalert2/commit/a4b79dd24942c4ad0b52dc55d69f3959a4e6a4a1))

## [11.4.36](https://github.com/sweetalert2/sweetalert2/compare/v11.4.35...v11.4.36) (2022-10-01)


### Bug Fixes

* video/audio tags in Safari ([#2509](https://github.com/sweetalert2/sweetalert2/issues/2509)) ([cd1132e](https://github.com/sweetalert2/sweetalert2/commit/cd1132e1b3d880ad39bd5266d1356675dec9d05e))

## [11.4.35](https://github.com/sweetalert2/sweetalert2/compare/v11.4.34...v11.4.35) (2022-09-28)


### Bug Fixes

* boolean params inn template ([#2506](https://github.com/sweetalert2/sweetalert2/issues/2506)) ([171f645](https://github.com/sweetalert2/sweetalert2/commit/171f6457a9b9958f2a86390371a06a4656ae3e5e))

## [11.4.34](https://github.com/sweetalert2/sweetalert2/compare/v11.4.33...v11.4.34) (2022-09-26)


### Bug Fixes

* add types to inputUtils.js ([#2500](https://github.com/sweetalert2/sweetalert2/issues/2500)) ([816b7ce](https://github.com/sweetalert2/sweetalert2/commit/816b7ce21f37db9dbf2d41ee6b0dcac883264391))

## [11.4.33](https://github.com/sweetalert2/sweetalert2/compare/v11.4.32...v11.4.33) (2022-09-13)


### Bug Fixes

* add types to enable-disable-elements.js ([#2495](https://github.com/sweetalert2/sweetalert2/issues/2495)) ([07ca6bb](https://github.com/sweetalert2/sweetalert2/commit/07ca6bb8487ea2c45a403d315cbabb760b367d3f))

## [11.4.32](https://github.com/sweetalert2/sweetalert2/compare/v11.4.31...v11.4.32) (2022-09-07)


### Bug Fixes

* add types to src/SweetAlert.js ([#2494](https://github.com/sweetalert2/sweetalert2/issues/2494)) ([5430fcb](https://github.com/sweetalert2/sweetalert2/commit/5430fcbdf2ef4514eb6c0322e8e9cb2543e2062d))

## [11.4.31](https://github.com/sweetalert2/sweetalert2/compare/v11.4.30...v11.4.31) (2022-09-06)


### Bug Fixes

* add types to getTemplateParams.js ([#2492](https://github.com/sweetalert2/sweetalert2/issues/2492)) ([60413f0](https://github.com/sweetalert2/sweetalert2/commit/60413f09300ec7bb0a09c65f058e15aa28282c59))

## [11.4.30](https://github.com/sweetalert2/sweetalert2/compare/v11.4.29...v11.4.30) (2022-09-05)


### Bug Fixes

* add types to Timer.js ([#2482](https://github.com/sweetalert2/sweetalert2/issues/2482)) ([b785030](https://github.com/sweetalert2/sweetalert2/commit/b785030108b886f28b34d7f61747dbc51bb4e575))

## [11.4.29](https://github.com/sweetalert2/sweetalert2/compare/v11.4.28...v11.4.29) (2022-08-20)


### Bug Fixes

* **toast:** html vertical alignment ([#2483](https://github.com/sweetalert2/sweetalert2/issues/2483)) ([374740f](https://github.com/sweetalert2/sweetalert2/commit/374740f76752d5a5799038590593d6bc34c4a9df))

## [11.4.28](https://github.com/sweetalert2/sweetalert2/compare/v11.4.27...v11.4.28) (2022-08-17)


### Bug Fixes

* add types to iosFix.js ([#2481](https://github.com/sweetalert2/sweetalert2/issues/2481)) ([82e7411](https://github.com/sweetalert2/sweetalert2/commit/82e7411316a3efa647750802375938f2af1a97e5))

## [11.4.27](https://github.com/sweetalert2/sweetalert2/compare/v11.4.26...v11.4.27) (2022-08-16)


### Bug Fixes

* add types to openPopup.js ([#2480](https://github.com/sweetalert2/sweetalert2/issues/2480)) ([de55163](https://github.com/sweetalert2/sweetalert2/commit/de55163d15974b53b2efd8f7cfc15a0029a68d04))

## [11.4.26](https://github.com/sweetalert2/sweetalert2/compare/v11.4.25...v11.4.26) (2022-08-06)


### Bug Fixes

* add types to utils.js ([65081d0](https://github.com/sweetalert2/sweetalert2/commit/65081d02b1a714ecd27680ad400aa9c0bb87685f))

## [11.4.25](https://github.com/sweetalert2/sweetalert2/compare/v11.4.24...v11.4.25) (2022-08-05)


### Bug Fixes

* add types to params.js ([#2473](https://github.com/sweetalert2/sweetalert2/issues/2473)) ([7c1c1a9](https://github.com/sweetalert2/sweetalert2/commit/7c1c1a94812ce88f669348b39479cffb23d1a34f))

## [11.4.24](https://github.com/sweetalert2/sweetalert2/compare/v11.4.23...v11.4.24) (2022-07-21)


### Bug Fixes

* use Array.from() instead of toArray util ([#2472](https://github.com/sweetalert2/sweetalert2/issues/2472)) ([93b1e35](https://github.com/sweetalert2/sweetalert2/commit/93b1e35142b0cebb6de743c995427f249bc00aeb))

## [11.4.23](https://github.com/sweetalert2/sweetalert2/compare/v11.4.22...v11.4.23) (2022-07-14)


### Bug Fixes

* add types to button-handlers.js ([e51f6c1](https://github.com/sweetalert2/sweetalert2/commit/e51f6c1df73b8a3f6e01709c28cc6b5d42cf0f50))

## [11.4.22](https://github.com/sweetalert2/sweetalert2/compare/v11.4.21...v11.4.22) (2022-07-13)


### Bug Fixes

* better description for Masyanya video ([e51a499](https://github.com/sweetalert2/sweetalert2/commit/e51a499ebe6ec60af806b03fa377aebbbddfe8b2))

## [11.4.21](https://github.com/sweetalert2/sweetalert2/compare/v11.4.20...v11.4.21) (2022-07-13)


### Bug Fixes

* add Masyanya's attempt to teach empathy to russians ([fc75aaf](https://github.com/sweetalert2/sweetalert2/commit/fc75aafc9b723740122e4afc880eefeec7155d24))

## [11.4.20](https://github.com/sweetalert2/sweetalert2/compare/v11.4.19...v11.4.20) (2022-07-05)


### Bug Fixes

* better anti-war message for Russians ([#2462](https://github.com/sweetalert2/sweetalert2/issues/2462)) ([1ad0dd9](https://github.com/sweetalert2/sweetalert2/commit/1ad0dd97ee11bd472c381e4063a9ec8fa0d40be1))

## [11.4.19](https://github.com/sweetalert2/sweetalert2/compare/v11.4.18...v11.4.19) (2022-06-27)


### Bug Fixes

* auto-import styles in Vite ([#2459](https://github.com/sweetalert2/sweetalert2/issues/2459)) ([31a98d6](https://github.com/sweetalert2/sweetalert2/commit/31a98d6dee29b1e402e5fd2ea1ba7745737c03e8))

## [11.4.18](https://github.com/sweetalert2/sweetalert2/compare/v11.4.17...v11.4.18) (2022-06-19)


### Bug Fixes

* better check for user's language ([11bcd99](https://github.com/sweetalert2/sweetalert2/commit/11bcd99df5dcde17a2f36ca5493db8b5c53dfe7e)), closes [#2456](https://github.com/sweetalert2/sweetalert2/issues/2456)

## [11.4.17](https://github.com/sweetalert2/sweetalert2/compare/v11.4.16...v11.4.17) (2022-05-24)


### Bug Fixes

* prevent re-rendering the same icon ([#2447](https://github.com/sweetalert2/sweetalert2/issues/2447)) ([0bae8b5](https://github.com/sweetalert2/sweetalert2/commit/0bae8b57d03a96852ffd2fd14f4c194f349313c3))

## [11.4.16](https://github.com/sweetalert2/sweetalert2/compare/v11.4.15...v11.4.16) (2022-05-23)


### Bug Fixes

* **types:** fix types for Swal.close() ([3cc9193](https://github.com/sweetalert2/sweetalert2/commit/3cc9193a01b2744acd32e0ff325ce7728c14330d))

## [11.4.15](https://github.com/sweetalert2/sweetalert2/compare/v11.4.14...v11.4.15) (2022-05-22)


### Bug Fixes

* remove unused globalState.deferDisposalTimer ([#2443](https://github.com/sweetalert2/sweetalert2/issues/2443)) ([a5f32e9](https://github.com/sweetalert2/sweetalert2/commit/a5f32e912027764a4ecad970f588ef456478f4c6))

## [11.4.14](https://github.com/sweetalert2/sweetalert2/compare/v11.4.13...v11.4.14) (2022-05-12)


### Bug Fixes

* numerical progressStepsDistance ([#2441](https://github.com/sweetalert2/sweetalert2/issues/2441)) ([98238a1](https://github.com/sweetalert2/sweetalert2/commit/98238a1cdf674cf84277b673764db70b7b5e8794))

## [11.4.13](https://github.com/sweetalert2/sweetalert2/compare/v11.4.12...v11.4.13) (2022-05-09)


### Bug Fixes

* show input container ([#2440](https://github.com/sweetalert2/sweetalert2/issues/2440)) ([ceb6940](https://github.com/sweetalert2/sweetalert2/commit/ceb6940d359f1065edb88e2afa2bf16d0b243cf4))

## [11.4.12](https://github.com/sweetalert2/sweetalert2/compare/v11.4.11...v11.4.12) (2022-05-08)


### Bug Fixes

* **types:** add missing `customClass.inputLabel` ([#2432](https://github.com/sweetalert2/sweetalert2/issues/2432)) ([f2152d2](https://github.com/sweetalert2/sweetalert2/commit/f2152d2f792faa75084934d83fd4e728c3799994))

## [11.4.11](https://github.com/sweetalert2/sweetalert2/compare/v11.4.10...v11.4.11) (2022-05-08)


### Bug Fixes

* use transparent background for progressSteps and input ([#2437](https://github.com/sweetalert2/sweetalert2/issues/2437)) ([ac9407f](https://github.com/sweetalert2/sweetalert2/commit/ac9407fcfc55f3a83f87a3275b54244299e69fb4))

## [11.4.10](https://github.com/sweetalert2/sweetalert2/compare/v11.4.9...v11.4.10) (2022-04-29)


### Bug Fixes

* throw warning about invalid inputType for input: textarea ([a26e08a](https://github.com/sweetalert2/sweetalert2/commit/a26e08abb2c1bea27fffbc0cbfe434add2d88135))

## [11.4.9](https://github.com/sweetalert2/sweetalert2/compare/v11.4.8...v11.4.9) (2022-04-21)


### Bug Fixes

* add STOP WAR message for Russians ([#2428](https://github.com/sweetalert2/sweetalert2/issues/2428)) ([64825e4](https://github.com/sweetalert2/sweetalert2/commit/64825e44f7a67e3a8b43d0b37ad665cc7fd4f78f))

## [11.4.8](https://github.com/sweetalert2/sweetalert2/compare/v11.4.7...v11.4.8) (2022-03-29)


### Bug Fixes

* bump cycjimmy/semantic-release-action to v3 ([f6cb46f](https://github.com/sweetalert2/sweetalert2/commit/f6cb46fa9fb0bab53c39d858c1d5d3c36833968f))

## [11.4.7](https://github.com/sweetalert2/sweetalert2/compare/v11.4.6...v11.4.7) (2022-03-24)


### Bug Fixes

* 'removeEventListener' of undefined ([#2421](https://github.com/sweetalert2/sweetalert2/issues/2421)) ([4f44984](https://github.com/sweetalert2/sweetalert2/commit/4f44984eb0f900cf8b2401a18511a55bd2eaaf42))

## [11.4.6](https://github.com/sweetalert2/sweetalert2/compare/v11.4.5...v11.4.6) (2022-03-19)


### Bug Fixes

* **types:** customClass can be also a string ([27e9282](https://github.com/sweetalert2/sweetalert2/commit/27e9282b743babab7631938c2394482c24d4755f)), closes [#2411](https://github.com/sweetalert2/sweetalert2/issues/2411)

## [11.4.5](https://github.com/sweetalert2/sweetalert2/compare/v11.4.4...v11.4.5) (2022-03-17)


### Bug Fixes

* rm cspell, it takes too long to install ([c39de26](https://github.com/sweetalert2/sweetalert2/commit/c39de260c70c7faf5b450d4c03fd7ea16cdb24db))

## [11.4.4](https://github.com/sweetalert2/sweetalert2/compare/v11.4.3...v11.4.4) (2022-02-21)


### Bug Fixes

* complete the promise when calling showValidationMessage() inside preConfirm ([#2409](https://github.com/sweetalert2/sweetalert2/issues/2409)) ([e2384a6](https://github.com/sweetalert2/sweetalert2/commit/e2384a68b8b9edf37b60c33916044c8d2539ab7b))

## [11.4.3](https://github.com/sweetalert2/sweetalert2/compare/v11.4.2...v11.4.3) (2022-02-21)


### Bug Fixes

* ignore keydown during IME composition ([#2408](https://github.com/sweetalert2/sweetalert2/issues/2408)) ([402bc8c](https://github.com/sweetalert2/sweetalert2/commit/402bc8cf8d0f823051cac1bd8f23c0feb3493239))

## [11.4.2](https://github.com/sweetalert2/sweetalert2/compare/v11.4.1...v11.4.2) (2022-02-20)


### Bug Fixes

* arrow keys when there are Confirm and Cancel buttons ([95f3632](https://github.com/sweetalert2/sweetalert2/commit/95f363211277c53c261b5cd884d24ec2742909b5))

## [11.4.1](https://github.com/sweetalert2/sweetalert2/compare/v11.4.0...v11.4.1) (2022-02-19)


### Bug Fixes

* isModal() to return true only if .swal2-shown is set on body ([#2405](https://github.com/sweetalert2/sweetalert2/issues/2405)) ([e0f2240](https://github.com/sweetalert2/sweetalert2/commit/e0f2240c7c936f38695debd34d04188612bfb4c1))

# [11.4.0](https://github.com/sweetalert2/sweetalert2/compare/v11.3.10...v11.4.0) (2022-02-06)


### Features

* add customClass.timerProgressBar ([#2401](https://github.com/sweetalert2/sweetalert2/issues/2401)) ([929359b](https://github.com/sweetalert2/sweetalert2/commit/929359b7afa5d6401afa9128869b47ebd5733781))

## [11.3.10](https://github.com/sweetalert2/sweetalert2/compare/v11.3.9...v11.3.10) (2022-01-26)


### Bug Fixes

* revert mistakenly deleted replace-in-file ([6c728fd](https://github.com/sweetalert2/sweetalert2/commit/6c728fdfc4b11e58c690c1ad0120a302941885fc))

## [11.3.9](https://github.com/sweetalert2/sweetalert2/compare/v11.3.8...v11.3.9) (2022-01-26)


### Bug Fixes

* remove type="module" from package.json ([0ae493b](https://github.com/sweetalert2/sweetalert2/commit/0ae493b808400bc2f9dc68a2a6b9a1ef5c6b3050))
* remove type="module" from package.json before building dist ([#2397](https://github.com/sweetalert2/sweetalert2/issues/2397)) ([1968d8b](https://github.com/sweetalert2/sweetalert2/commit/1968d8b5f446f950d3dff214e25f6db3ecaef51e))

## [11.3.8](https://github.com/sweetalert2/sweetalert2/compare/v11.3.7...v11.3.8) (2022-01-26)


### Bug Fixes

* use ESM modules for dev/build tools ([1b182e6](https://github.com/sweetalert2/sweetalert2/commit/1b182e6b04ec847ffbb040f10a4a8d4194daed4c))

## [11.3.7](https://github.com/sweetalert2/sweetalert2/compare/v11.3.6...v11.3.7) (2022-01-26)


### Bug Fixes

* allowEnterKey when input is set ([#2388](https://github.com/sweetalert2/sweetalert2/issues/2388)) ([a71c73f](https://github.com/sweetalert2/sweetalert2/commit/a71c73f7f473c834a602e948ab94590b0b3c245a))

## [11.3.6](https://github.com/sweetalert2/sweetalert2/compare/v11.3.5...v11.3.6) (2022-01-17)


### Bug Fixes

* add types to getTemplateParams.js ([7a48d60](https://github.com/sweetalert2/sweetalert2/commit/7a48d60013db62d0d7862bda334c84754dd6c899))

## [11.3.5](https://github.com/sweetalert2/sweetalert2/compare/v11.3.4...v11.3.5) (2022-01-13)


### Bug Fixes

* throw error when returnInputValueOnDeny is used without input ([#2381](https://github.com/sweetalert2/sweetalert2/issues/2381)) ([a09fc87](https://github.com/sweetalert2/sweetalert2/commit/a09fc870a9aef8bfb257c3d0dd81a1cd667d3785))

## [11.3.4](https://github.com/sweetalert2/sweetalert2/compare/v11.3.3...v11.3.4) (2022-01-07)


### Bug Fixes

* grammar with cspell + add some types ([#2379](https://github.com/sweetalert2/sweetalert2/issues/2379)) ([c986e40](https://github.com/sweetalert2/sweetalert2/commit/c986e4028874cf1b8cd1622ead15086353fcfe79))

## [11.3.3](https://github.com/sweetalert2/sweetalert2/compare/v11.3.2...v11.3.3) (2022-01-01)


### Bug Fixes

* getInput() ([#2376](https://github.com/sweetalert2/sweetalert2/issues/2376)) ([f308103](https://github.com/sweetalert2/sweetalert2/commit/f3081037492ccb546c0b8ce1d9195907c0161c87))

## [11.3.2](https://github.com/sweetalert2/sweetalert2/compare/v11.3.1...v11.3.2) (2021-12-30)


### Bug Fixes

* enable type checking ([#2373](https://github.com/sweetalert2/sweetalert2/issues/2373)) ([1f052ba](https://github.com/sweetalert2/sweetalert2/commit/1f052baf691b185ee84752424b95826eda991da6))

## [11.3.1](https://github.com/sweetalert2/sweetalert2/compare/v11.3.0...v11.3.1) (2021-12-28)


### Bug Fixes

* move _main() to class SweetAlert ([#2372](https://github.com/sweetalert2/sweetalert2/issues/2372)) ([bb11ce2](https://github.com/sweetalert2/sweetalert2/commit/bb11ce23ba6a57a64ad515ec03f844278ed95948))

# [11.3.0](https://github.com/sweetalert2/sweetalert2/compare/v11.2.2...v11.3.0) (2021-12-05)


### Features

* add color param ([#2362](https://github.com/sweetalert2/sweetalert2/issues/2362)) ([e845d9e](https://github.com/sweetalert2/sweetalert2/commit/e845d9e5b5c080161a37e5dfd954b1fa2b553e7a))

## [11.2.2](https://github.com/sweetalert2/sweetalert2/compare/v11.2.1...v11.2.2) (2021-12-03)


### Bug Fixes

* detecting toast so removePopupAndResetState() would work properly ([#2360](https://github.com/sweetalert2/sweetalert2/issues/2360)) ([afef35a](https://github.com/sweetalert2/sweetalert2/commit/afef35a291f389fdbed414b8de028382e8458e0a))

## [11.2.1](https://github.com/sweetalert2/sweetalert2/compare/v11.2.0...v11.2.1) (2021-11-25)


### Bug Fixes

* **a11y:** buttons contrast ratio 4.5 ([#2355](https://github.com/sweetalert2/sweetalert2/issues/2355)) ([e18760b](https://github.com/sweetalert2/sweetalert2/commit/e18760b82d978b61bd295ceae56d3d00e804a17a))

# [11.2.0](https://github.com/sweetalert2/sweetalert2/compare/v11.1.10...v11.2.0) (2021-11-20)


### Features

* add new animation for question, info and warning mark ([#2351](https://github.com/sweetalert2/sweetalert2/issues/2351)) ([c5d8b68](https://github.com/sweetalert2/sweetalert2/commit/c5d8b681197575cc73509448bd2e824bcf27372d))

## [11.1.10](https://github.com/sweetalert2/sweetalert2/compare/v11.1.9...v11.1.10) (2021-11-08)


### Bug Fixes

* reverse buttons in toasts ([#2344](https://github.com/sweetalert2/sweetalert2/issues/2344)) ([36eb14d](https://github.com/sweetalert2/sweetalert2/commit/36eb14dd407009b1dd2edceef53313807ade5f63))

## [11.1.9](https://github.com/sweetalert2/sweetalert2/compare/v11.1.8...v11.1.9) (2021-10-16)


### Bug Fixes

* handle the rejection of the initial Swal when chaining multiple Swal inside preConfirm ([#2335](https://github.com/sweetalert2/sweetalert2/issues/2335)) ([84e2e55](https://github.com/sweetalert2/sweetalert2/commit/84e2e55bbbaa9cd1fac0c65f21e63e2c0ecee59e))

## [11.1.8](https://github.com/sweetalert2/sweetalert2/compare/v11.1.7...v11.1.8) (2021-10-14)


### Bug Fixes

* preConfirm & preDeny promise rejections rejects the main Swal.fire promise ([#2334](https://github.com/sweetalert2/sweetalert2/issues/2334)) ([040b7a9](https://github.com/sweetalert2/sweetalert2/commit/040b7a9beec3da92561462b0dcb307b521464338))

## [11.1.7](https://github.com/sweetalert2/sweetalert2/compare/v11.1.6...v11.1.7) (2021-09-22)


### Bug Fixes

* buttons outline for toasts ([a51814f](https://github.com/sweetalert2/sweetalert2/commit/a51814f38fe0b674d76292e7c826e50560cedc2c))

## [11.1.6](https://github.com/sweetalert2/sweetalert2/compare/v11.1.5...v11.1.6) (2021-09-19)


### Bug Fixes

* improve toasts styles ([afb7942](https://github.com/sweetalert2/sweetalert2/commit/afb7942740bdd53385d1cd9249d726fcdc9be258))

## [11.1.5](https://github.com/sweetalert2/sweetalert2/compare/v11.1.4...v11.1.5) (2021-09-07)


### Bug Fixes

* get rid of workabound for bottom gap in Firefox, fix it properly ([#2317](https://github.com/sweetalert2/sweetalert2/issues/2317)) ([7857b9e](https://github.com/sweetalert2/sweetalert2/commit/7857b9eb6f88066864bb1fe1a9271e233007faca))

## [11.1.4](https://github.com/sweetalert2/sweetalert2/compare/v11.1.3...v11.1.4) (2021-08-19)


### Bug Fixes

* **docs:** `html` precides over `text` ([5084d76](https://github.com/sweetalert2/sweetalert2/commit/5084d761686ed7fb9c5a1882c7a3811bf6bbd599)), closes [#2312](https://github.com/sweetalert2/sweetalert2/issues/2312)

## [11.1.3](https://github.com/sweetalert2/sweetalert2/compare/v11.1.2...v11.1.3) (2021-08-18)


### Bug Fixes

* remove hardcoded max-width from input='number' ([b186823](https://github.com/sweetalert2/sweetalert2/commit/b186823674bd097b9f2cc136f36d5367a31e3894))

## [11.1.2](https://github.com/sweetalert2/sweetalert2/compare/v11.1.1...v11.1.2) (2021-08-03)


### Bug Fixes

* **types:** add missing updatable parameters ([#2304](https://github.com/sweetalert2/sweetalert2/issues/2304)) ([317f826](https://github.com/sweetalert2/sweetalert2/commit/317f8265f7c05d27d4151ec1c13b5f866feb134e))

## [11.1.1](https://github.com/sweetalert2/sweetalert2/compare/v11.1.0...v11.1.1) (2021-08-03)


### Bug Fixes

* unsetting `aria-hidden="true"` when modal is called twice ([#2306](https://github.com/sweetalert2/sweetalert2/issues/2306)) ([64223a7](https://github.com/sweetalert2/sweetalert2/commit/64223a7bad995c9d760df2d6c58ffc906c5a7d5a))

# [11.1.0](https://github.com/sweetalert2/sweetalert2/compare/v11.0.20...v11.1.0) (2021-07-30)


### Features

* make preConfirm and preDeny updatable ([#2300](https://github.com/sweetalert2/sweetalert2/issues/2300)) ([e04ba05](https://github.com/sweetalert2/sweetalert2/commit/e04ba0569bbe3a2a3d4e83f20d5fd4832ac1b10f))

## [11.0.20](https://github.com/sweetalert2/sweetalert2/compare/v11.0.19...v11.0.20) (2021-07-23)


### Bug Fixes

* overflowing children of html-container ([#2295](https://github.com/sweetalert2/sweetalert2/issues/2295)) ([f2724f3](https://github.com/sweetalert2/sweetalert2/commit/f2724f3cccc43ec154d57a87ac26f17788eafaef))
* **scss:** add $swal2-color variable ([10745a7](https://github.com/sweetalert2/sweetalert2/commit/10745a72a54ae45eef5752a5e34576deeb938b26))

## [11.0.19](https://github.com/sweetalert2/sweetalert2/compare/v11.0.18...v11.0.19) (2021-07-19)


### Bug Fixes

* modal width with textarea inside ([#2293](https://github.com/sweetalert2/sweetalert2/issues/2293)) ([c1aa615](https://github.com/sweetalert2/sweetalert2/commit/c1aa6155ea12a55b4a4d01b3a7bbd0354389e703))

## [11.0.18](https://github.com/sweetalert2/sweetalert2/compare/v11.0.17...v11.0.18) (2021-06-20)


### Bug Fixes

* disable pointer-events for toast container ([#2278](https://github.com/sweetalert2/sweetalert2/issues/2278)) ([08defbf](https://github.com/sweetalert2/sweetalert2/commit/08defbf1d7040d94bbfabf52d1ad074d98ac7474))

## [11.0.17](https://github.com/sweetalert2/sweetalert2/compare/v11.0.16...v11.0.17) (2021-06-11)


### Bug Fixes

* aria-describedby expects ID ([#2274](https://github.com/sweetalert2/sweetalert2/issues/2274)) ([68e6ce7](https://github.com/sweetalert2/sweetalert2/commit/68e6ce73bd243742568783899097ce730a746193))

## [11.0.16](https://github.com/sweetalert2/sweetalert2/compare/v11.0.15...v11.0.16) (2021-05-30)


### Bug Fixes

* warning for allowOutsideClick ([#2270](https://github.com/sweetalert2/sweetalert2/issues/2270)) ([fbe52c3](https://github.com/sweetalert2/sweetalert2/commit/fbe52c3d7db88c9806477470439c9f3850dbe15b))

## [11.0.15](https://github.com/sweetalert2/sweetalert2/compare/v11.0.14...v11.0.15) (2021-05-29)


### Bug Fixes

* **types:** add missing types for Swal.getContainer() ([5b87ee7](https://github.com/sweetalert2/sweetalert2/commit/5b87ee7fa8fd8f754add8d52aa7739e1bd62563c))

## [11.0.14](https://github.com/sweetalert2/sweetalert2/compare/v11.0.13...v11.0.14) (2021-05-29)


### Bug Fixes

* **safari:** purge container instead of removing it ([#2268](https://github.com/sweetalert2/sweetalert2/issues/2268)) ([5559256](https://github.com/sweetalert2/sweetalert2/commit/5559256ff407c31f05407de76bc5eb1b5f26fc6a))

## [11.0.13](https://github.com/sweetalert2/sweetalert2/compare/v11.0.12...v11.0.13) (2021-05-29)


### Bug Fixes

* scroll textarea in iOS ([#2267](https://github.com/sweetalert2/sweetalert2/issues/2267)) ([a14bdc0](https://github.com/sweetalert2/sweetalert2/commit/a14bdc0fda91944fd1e70d562a2158145c20d1ee))

## [11.0.12](https://github.com/sweetalert2/sweetalert2/compare/v11.0.11...v11.0.12) (2021-05-27)


### Bug Fixes

* show loading while waiting for inputValue promise ([#2260](https://github.com/sweetalert2/sweetalert2/issues/2260)) ([3cf8608](https://github.com/sweetalert2/sweetalert2/commit/3cf86082fde05db742e66648679126477c530931))

## [11.0.11](https://github.com/sweetalert2/sweetalert2/compare/v11.0.10...v11.0.11) (2021-05-23)


### Bug Fixes

* follow-up for [#2258](https://github.com/sweetalert2/sweetalert2/issues/2258) ([450fdfd](https://github.com/sweetalert2/sweetalert2/commit/450fdfdd4feba757f3aa818920bc1b90d6c4bb13))

## [11.0.10](https://github.com/sweetalert2/sweetalert2/compare/v11.0.9...v11.0.10) (2021-05-23)


### Bug Fixes

* disable pointer-events on .swal2-container when backdrop: false ([#2258](https://github.com/sweetalert2/sweetalert2/issues/2258)) ([4619c23](https://github.com/sweetalert2/sweetalert2/commit/4619c239d42f203a9a71fd3acb2adcc7efc6f4d6))

## [11.0.9](https://github.com/sweetalert2/sweetalert2/compare/v11.0.8...v11.0.9) (2021-05-21)


### Bug Fixes

* this in lifecycle hooks ([#2256](https://github.com/sweetalert2/sweetalert2/issues/2256)) ([959e103](https://github.com/sweetalert2/sweetalert2/commit/959e103b4d8b296f51fed4c0780c5af3a1d54071))

## [11.0.8](https://github.com/sweetalert2/sweetalert2/compare/v11.0.7...v11.0.8) (2021-05-19)


### Bug Fixes

* **scss:** add $swal2-html-container-word-break ([fa966dd](https://github.com/sweetalert2/sweetalert2/commit/fa966dd0aa40529363c4a16423ede6e5bc5bf54b))

## [11.0.7](https://github.com/sweetalert2/sweetalert2/compare/v11.0.6...v11.0.7) (2021-05-17)


### Bug Fixes

* do not build for old browsers ([#2251](https://github.com/sweetalert2/sweetalert2/issues/2251)) ([d769162](https://github.com/sweetalert2/sweetalert2/commit/d76916219eb10e3e368398078812806cc5f044aa))

## [11.0.6](https://github.com/sweetalert2/sweetalert2/compare/v11.0.5...v11.0.6) (2021-05-17)


### Bug Fixes

* do not use runIfFunction() helper for document.activeElement.blur() ([fc8f893](https://github.com/sweetalert2/sweetalert2/commit/fc8f893791e235691c63dac0d3776fe41f274cca)), closes [#2250](https://github.com/sweetalert2/sweetalert2/issues/2250)

## [11.0.5](https://github.com/sweetalert2/sweetalert2/compare/v11.0.4...v11.0.5) (2021-05-16)


### Bug Fixes

* add scss variables for .swal2-title ([a280885](https://github.com/sweetalert2/sweetalert2/commit/a280885165fb0d3db218b8e90f32beb6e4e8ebf9))

## [11.0.4](https://github.com/sweetalert2/sweetalert2/compare/v11.0.3...v11.0.4) (2021-05-16)


### Bug Fixes

* progress steps margin ([7a105ca](https://github.com/sweetalert2/sweetalert2/commit/7a105caec7c92e3b06c192c4f1167a572d8f441c))

## [11.0.3](https://github.com/sweetalert2/sweetalert2/compare/v11.0.2...v11.0.3) (2021-05-16)


### Bug Fixes

* bottom gap ([eafe992](https://github.com/sweetalert2/sweetalert2/commit/eafe992a8ac362b46611b3ac0e7670b8f718e8ac))

## [11.0.2](https://github.com/sweetalert2/sweetalert2/compare/v11.0.1...v11.0.2) (2021-05-16)


### Bug Fixes

* returnInputValueOnDeny + inputValidator ([#2248](https://github.com/sweetalert2/sweetalert2/issues/2248)) ([ce83192](https://github.com/sweetalert2/sweetalert2/commit/ce83192649c40d93d95c513558c7fb9e62af0ddb))

## [11.0.1](https://github.com/sweetalert2/sweetalert2/compare/v11.0.0...v11.0.1) (2021-05-16)


### Bug Fixes

* footer horizontal padding ([b1d623d](https://github.com/sweetalert2/sweetalert2/commit/b1d623d70fac5e607d5252105ee40229c6755ade))
* width: 100% ([#2247](https://github.com/sweetalert2/sweetalert2/issues/2247)) ([6313681](https://github.com/sweetalert2/sweetalert2/commit/6313681ab6bbc12b73d68c53579cb4e14b893a7e))

# [11.0.0](https://github.com/sweetalert2/sweetalert2/compare/v10.16.7...v11.0.0) (2021-05-14)


### Bug Fixes

* container layout for mobile devices ([#2244](https://github.com/sweetalert2/sweetalert2/issues/2244)) ([0fffeda](https://github.com/sweetalert2/sweetalert2/commit/0fffedaa3fc4af1789b54eb6f4411fc02bbde6e9))
* popup centering in Safari ([#2242](https://github.com/sweetalert2/sweetalert2/issues/2242)) ([e86d208](https://github.com/sweetalert2/sweetalert2/commit/e86d208c9f8cbed420b8255bd9c75c59e9cb248b))


* BREAKING CHANGE: move loader in toasts to the left side, replacing the icon (#2240) ([3ec9fae](https://github.com/sweetalert2/sweetalert2/commit/3ec9faec59ad2fc6b67a96161b83cac34786b1a1)), closes [#2240](https://github.com/sweetalert2/sweetalert2/issues/2240)
* BREAKING CHANGE: switch container to CSS Grid Layout (#2239) ([706665d](https://github.com/sweetalert2/sweetalert2/commit/706665d42075c6033a07c443fc97e98c02e37541)), closes [#2239](https://github.com/sweetalert2/sweetalert2/issues/2239)
* BREAKING CHANGE: change toast layout (#2238) ([ce5cad7](https://github.com/sweetalert2/sweetalert2/commit/ce5cad7eec118ce569a0fc894830fc0bf99506c0)), closes [#2238](https://github.com/sweetalert2/sweetalert2/issues/2238)
* BREAKING CHANGE: switch to CSS Grid Layout (#2237) ([8d8253a](https://github.com/sweetalert2/sweetalert2/commit/8d8253aaf9c0190ff7925c85e843d8594ca9a7da)), closes [#2237](https://github.com/sweetalert2/sweetalert2/issues/2237)
* BREAKING CHANGE: remove .swal2-header and .swal2-content (#2232) ([18adb8b](https://github.com/sweetalert2/sweetalert2/commit/18adb8b7911caba104d4fd299195dcbed58eea34)), closes [#2232](https://github.com/sweetalert2/sweetalert2/issues/2232)
* BREAKING CHANGE: remove deprecated animation param ([19d1efe](https://github.com/sweetalert2/sweetalert2/commit/19d1efe37f0198c9054650ef65d1656077739ff8))
* BREAKING CHANGE: remove deprecated lifecycle hooks ([ed84b89](https://github.com/sweetalert2/sweetalert2/commit/ed84b898ddad1cf5940a2d0db0b88b00844ce78e))
* BREAKING CHANGE: remove .queue() (close #2229) ([fec7977](https://github.com/sweetalert2/sweetalert2/commit/fec797717b03119f79db97adf5fe7f8593d4ae8a)), closes [#2229](https://github.com/sweetalert2/sweetalert2/issues/2229)
* BREAKING CHANGE: Drop IE11 and old Edge support (#2191) ([c0421e5](https://github.com/sweetalert2/sweetalert2/commit/c0421e5002531d8a4bda8eb3276f7ffb0060ab01)), closes [#2191](https://github.com/sweetalert2/sweetalert2/issues/2191)
* BREAKING CHANGE: Update btn colors (#2227) ([0dd06d9](https://github.com/sweetalert2/sweetalert2/commit/0dd06d94bb336efa05521b31977254045641417f)), closes [#2227](https://github.com/sweetalert2/sweetalert2/issues/2227)


### BREAKING CHANGES

* move loader in toasts to the left side, replacing the icon
* switch container to CSS Grid Layout
* change toast layout
* switch to CSS Grid Layout
* remove .swal2-header and .swal2-content

* Remove position: absolute from close button
* remove deprecated animation param
* remove deprecated lifecycle hooks
* remove .queue()
* Drop IE11 and old Edge support (#2191)
* Update btn colors

## [10.16.7](https://github.com/sweetalert2/sweetalert2/compare/v10.16.6...v10.16.7) (2021-05-02)


### Bug Fixes

* deprecate .queue() method, connected to [#2229](https://github.com/sweetalert2/sweetalert2/issues/2229) ([11ee2ed](https://github.com/sweetalert2/sweetalert2/commit/11ee2ed4ab2fb96a0a41e73a365a08cbbc715358))

## [10.16.6](https://github.com/sweetalert2/sweetalert2/compare/v10.16.5...v10.16.6) (2021-04-22)


### Bug Fixes

* prevent shrinking of radio/checkbox inputs ([5150086](https://github.com/sweetalert2/sweetalert2/commit/5150086bd3224f3bbb6e67ece08fd2c3d994253c))

## [10.16.5](https://github.com/sweetalert2/sweetalert2/compare/v10.16.4...v10.16.5) (2021-04-20)


### Bug Fixes

* showClass/hideClass passed via .mixin() should be treated the same as passed via .fire() ([#2179](https://github.com/sweetalert2/sweetalert2/issues/2179)) ([d228741](https://github.com/sweetalert2/sweetalert2/commit/d228741b9d406cbec2f9d6dd3a4efab5d25d317d))

## [10.16.4](https://github.com/sweetalert2/sweetalert2/compare/v10.16.3...v10.16.4) (2021-04-19)


### Bug Fixes

* remove horizontal padding for .swal2-actions ([446e7b5](https://github.com/sweetalert2/sweetalert2/commit/446e7b578058a9ecfb023f5fb09248648d7a6cb1))
* trim string params from <template> ([e779812](https://github.com/sweetalert2/sweetalert2/commit/e779812a9c5767d94b1d74632b3a133ec342816b))
* use display: block for popup title ([27fa048](https://github.com/sweetalert2/sweetalert2/commit/27fa048d4e7b5aeb78d9622baa38704759160b38))

## [10.16.3](https://github.com/sweetalert2/sweetalert2/compare/v10.16.2...v10.16.3) (2021-04-16)


### Bug Fixes

* publish dist files to GitHub Releases ([b205739](https://github.com/sweetalert2/sweetalert2/commit/b205739f88f81bd2cfb6635c8899811cd2deb59d))

## [10.16.2](https://github.com/sweetalert2/sweetalert2/compare/v10.16.1...v10.16.2) (2021-04-14)


### Bug Fixes

* **sass:** add $swal2-toast-content-margin variable ([63d85df](https://github.com/sweetalert2/sweetalert2/commit/63d85df73888364a9e172ca724c267fc678ba641))

## [10.16.1](https://github.com/sweetalert2/sweetalert2/compare/v10.16.0...v10.16.1) (2021-04-14)


### Bug Fixes

* get rid of toast-column class ([#2215](https://github.com/sweetalert2/sweetalert2/issues/2215)) ([6150573](https://github.com/sweetalert2/sweetalert2/commit/6150573a26ddbe7a2847add0967a657dd37bac45))

# [10.16.0](https://github.com/sweetalert2/sweetalert2/compare/v10.15.7...v10.16.0) (2021-04-07)


### Features

* add returnFocus param ([#2210](https://github.com/sweetalert2/sweetalert2/issues/2210)) ([ff2eb81](https://github.com/sweetalert2/sweetalert2/commit/ff2eb81e02ad430fedd3f51a881909588be645ba))

## [10.15.7](https://github.com/sweetalert2/sweetalert2/compare/v10.15.6...v10.15.7) (2021-03-26)


### Bug Fixes

* Cannot read property 'stopKeydownPropagation' of undefined fix [#2204](https://github.com/sweetalert2/sweetalert2/issues/2204) ([541e8ab](https://github.com/sweetalert2/sweetalert2/commit/541e8abf2cc4c0b8892dcf1a7ca9a04cd21744ae))

## [10.15.6](https://github.com/sweetalert2/sweetalert2/compare/v10.15.5...v10.15.6) (2021-03-17)


### Bug Fixes

* remove display: none from .swal2-validation-message ([#2193](https://github.com/sweetalert2/sweetalert2/issues/2193)) ([2e4ce60](https://github.com/sweetalert2/sweetalert2/commit/2e4ce608cca9b608470ea7779c81741c28f40e94))

## [10.15.5](https://github.com/sweetalert2/sweetalert2/compare/v10.15.4...v10.15.5) (2021-02-19)


### Bug Fixes

* mixin params added later should take precedence over mixin params added earlier  ([#2176](https://github.com/sweetalert2/sweetalert2/issues/2176)) ([9336fa1](https://github.com/sweetalert2/sweetalert2/commit/9336fa120fe19b99ef22873c246b033f5ec01cae)), closes [#2174](https://github.com/sweetalert2/sweetalert2/issues/2174)

## [10.15.4](https://github.com/sweetalert2/sweetalert2/compare/v10.15.3...v10.15.4) (2021-02-18)


### Bug Fixes

* allow icons without `icon` param ([#2166](https://github.com/sweetalert2/sweetalert2/issues/2166)) ([bbc4357](https://github.com/sweetalert2/sweetalert2/commit/bbc435772ed11caf064fe3714fe9288181e575a6))

## [10.15.3](https://github.com/sweetalert2/sweetalert2/compare/v10.15.2...v10.15.3) (2021-02-18)


### Bug Fixes

* do not use zoom: 1 because of warnings in Firefox ([befaa51](https://github.com/sweetalert2/sweetalert2/commit/befaa5151716a22800865577dbf3f6b11923ab9e)), closes [/github.com/sweetalert2/sweetalert2/pull/1783#issuecomment-781236254](https://github.com//github.com/sweetalert2/sweetalert2/pull/1783/issues/issuecomment-781236254)

## [10.15.2](https://github.com/sweetalert2/sweetalert2/compare/v10.15.1...v10.15.2) (2021-02-17)


### Bug Fixes

* hide the confirm button when inputOptions is a promise ([9bacebb](https://github.com/sweetalert2/sweetalert2/commit/9bacebb0f227cc7fe08d3004f8c5cadba4f80e93))

## [10.15.1](https://github.com/sweetalert2/sweetalert2/compare/v10.15.0...v10.15.1) (2021-02-16)


### Bug Fixes

* percentage width should work for toasts ([#2171](https://github.com/sweetalert2/sweetalert2/issues/2171)) ([50144a0](https://github.com/sweetalert2/sweetalert2/commit/50144a06602e22cbb9eced3d1e4f3630ded86b2b))

# [10.15.0](https://github.com/sweetalert2/sweetalert2/compare/v10.14.1...v10.15.0) (2021-02-15)


### Features

* add customClass.htmlContainer ([#2169](https://github.com/sweetalert2/sweetalert2/issues/2169)) ([af69b70](https://github.com/sweetalert2/sweetalert2/commit/af69b7098dc9fe4f75ca0f6f8e163b674250ce1e))

## [10.14.1](https://github.com/sweetalert2/sweetalert2/compare/v10.14.0...v10.14.1) (2021-02-12)


### Bug Fixes

* Swal.getIcon() to work in jest environment ([#2163](https://github.com/sweetalert2/sweetalert2/issues/2163)) ([f9c936e](https://github.com/sweetalert2/sweetalert2/commit/f9c936e9692cd5075e7da84f3dac38341590a614))

# [10.14.0](https://github.com/sweetalert2/sweetalert2/compare/v10.13.3...v10.14.0) (2021-01-28)


### Features

* add showLoaderOnDeny param ([#2161](https://github.com/sweetalert2/sweetalert2/issues/2161)) ([0970d56](https://github.com/sweetalert2/sweetalert2/commit/0970d565313f251533bf5e4a0f832f26513eb3be))

## [10.13.3](https://github.com/sweetalert2/sweetalert2/compare/v10.13.2...v10.13.3) (2021-01-25)


### Bug Fixes

* apply $swal2-icon-size to success and error icons ([#2158](https://github.com/sweetalert2/sweetalert2/issues/2158)) ([f367041](https://github.com/sweetalert2/sweetalert2/commit/f367041215c7b44cdc4968bc45458c8e4ecd7e0b))

## [10.13.2](https://github.com/sweetalert2/sweetalert2/compare/v10.13.1...v10.13.2) (2021-01-25)


### Bug Fixes

* warnings in IE11 for invalid elements in templates ([#2157](https://github.com/sweetalert2/sweetalert2/issues/2157)) ([3f9cbd6](https://github.com/sweetalert2/sweetalert2/commit/3f9cbd6e67559a1d91cdd6cb5e3179a09a980c61))

## [10.13.1](https://github.com/sweetalert2/sweetalert2/compare/v10.13.0...v10.13.1) (2021-01-24)


### Bug Fixes

* only throw warnings for direct children in template ([#2156](https://github.com/sweetalert2/sweetalert2/issues/2156)) ([a0d19ea](https://github.com/sweetalert2/sweetalert2/commit/a0d19ea49dc12d29c952a4025acfcffc0d45c73a))

# [10.13.0](https://github.com/sweetalert2/sweetalert2/compare/v10.12.7...v10.13.0) (2021-01-05)


### Features

* add customClass.inputLabel ([4d0f89c](https://github.com/sweetalert2/sweetalert2/commit/4d0f89c87966c7c49e636c6e16e4738d8180144c))

## [10.12.7](https://github.com/sweetalert2/sweetalert2/compare/v10.12.6...v10.12.7) (2021-01-01)


### Bug Fixes

* do not animate timer progress bar is timer was unset (fix [#2147](https://github.com/sweetalert2/sweetalert2/issues/2147)) ([3b165eb](https://github.com/sweetalert2/sweetalert2/commit/3b165eb8ad4fb98184d7fe910fbdca83f7ad5e49))

## [10.12.6](https://github.com/sweetalert2/sweetalert2/compare/v10.12.5...v10.12.6) (2020-12-23)


### Bug Fixes

* do not close toast by internal click in case the timer is set ([03f5469](https://github.com/sweetalert2/sweetalert2/commit/03f54693cb5d76bf99fa230fd63cca0636327649))

## [10.12.5](https://github.com/sweetalert2/sweetalert2/compare/v10.12.4...v10.12.5) (2020-12-12)


### Bug Fixes

* customClass default value: undefined -> empty object ([#2137](https://github.com/sweetalert2/sweetalert2/issues/2137)) ([39bba2d](https://github.com/sweetalert2/sweetalert2/commit/39bba2d869c47b7f152a4929a85225f2676a1c4c))

## [10.12.4](https://github.com/sweetalert2/sweetalert2/compare/v10.12.3...v10.12.4) (2020-12-09)


### Bug Fixes

* params precedence, user params > template params > mixin params ([#2133](https://github.com/sweetalert2/sweetalert2/issues/2133)) ([98f44b4](https://github.com/sweetalert2/sweetalert2/commit/98f44b457ef5c9bf8784e6f3209bfa0000aafe31))

## [10.12.3](https://github.com/sweetalert2/sweetalert2/compare/v10.12.2...v10.12.3) (2020-12-07)


### Bug Fixes

* support empty strings in template attributes ([#2130](https://github.com/sweetalert2/sweetalert2/issues/2130)) ([8e30ea5](https://github.com/sweetalert2/sweetalert2/commit/8e30ea5b7483b58586517234d68dcb0d8a1e281e))

## [10.12.2](https://github.com/sweetalert2/sweetalert2/compare/v10.12.1...v10.12.2) (2020-12-07)


### Bug Fixes

* ignore null values for attributes in template elements ([#2128](https://github.com/sweetalert2/sweetalert2/issues/2128)) ([bd6ac8d](https://github.com/sweetalert2/sweetalert2/commit/bd6ac8da0336274074faeb217b232e0feb90d49e))

## [10.12.1](https://github.com/sweetalert2/sweetalert2/compare/v10.12.0...v10.12.1) (2020-12-07)


### Bug Fixes

* template params precedence over user/mixin params ([#2126](https://github.com/sweetalert2/sweetalert2/issues/2126)) ([159cc04](https://github.com/sweetalert2/sweetalert2/commit/159cc041c3a04224219a2b93a8365bda03f9ae45))

# [10.12.0](https://github.com/sweetalert2/sweetalert2/compare/v10.11.1...v10.12.0) (2020-12-06)


### Features

* add ability to trigger popups declaratively ([#2122](https://github.com/sweetalert2/sweetalert2/issues/2122)) ([8c2acde](https://github.com/sweetalert2/sweetalert2/commit/8c2acde33fb777cb2cbf37b00c963aa95b1defdf))

## [10.11.1](https://github.com/sweetalert2/sweetalert2/compare/v10.11.0...v10.11.1) (2020-12-03)


### Bug Fixes

* resizing popup when resizing textarea ([#2121](https://github.com/sweetalert2/sweetalert2/issues/2121)) ([a55ee25](https://github.com/sweetalert2/sweetalert2/commit/a55ee25503425b1b43d5ca975d02eadfc585419c))

# [10.11.0](https://github.com/sweetalert2/sweetalert2/compare/v10.10.4...v10.11.0) (2020-12-02)


### Features

* add declarative templates support ([#2112](https://github.com/sweetalert2/sweetalert2/issues/2112)) ([ff64d26](https://github.com/sweetalert2/sweetalert2/commit/ff64d26dad50e5b931a2808263484ef6f9c37417))

## [10.10.4](https://github.com/sweetalert2/sweetalert2/compare/v10.10.3...v10.10.4) (2020-11-26)


### Bug Fixes

* prevent setting innerHTML which is unsafe ([#2116](https://github.com/sweetalert2/sweetalert2/issues/2116)) ([35fcdfa](https://github.com/sweetalert2/sweetalert2/commit/35fcdfaae996f787e6cd1199f50595d65f8b673a))

## [10.10.3](https://github.com/sweetalert2/sweetalert2/compare/v10.10.2...v10.10.3) (2020-11-25)


### Bug Fixes

* setting inputValue to null when input is select ([#2115](https://github.com/sweetalert2/sweetalert2/issues/2115)) ([1950fb7](https://github.com/sweetalert2/sweetalert2/commit/1950fb715d7c64e244ff462176be32769318a623))

## [10.10.2](https://github.com/sweetalert2/sweetalert2/compare/v10.10.1...v10.10.2) (2020-11-24)


### Bug Fixes

* allow width param to be string e.g. '500' ([#2114](https://github.com/sweetalert2/sweetalert2/issues/2114)) ([b4a4bfb](https://github.com/sweetalert2/sweetalert2/commit/b4a4bfb0f121e4c03eb8c24bceed441733645a17))

## [10.10.1](https://github.com/sweetalert2/sweetalert2/compare/v10.10.0...v10.10.1) (2020-11-15)


### Bug Fixes

* **types**: getCloseButton(): HTMLButtonElement | null ([ecaaf13](https://github.com/sweetalert2/sweetalert2/commit/ecaaf135dee814bbe31ee3d76c95cb9dd249cff8))

# [10.10.0](https://github.com/sweetalert2/sweetalert2/compare/v10.9.1...v10.10.0) (2020-11-11)


### Features

* showLoading(buttonToReplace) ([#2107](https://github.com/sweetalert2/sweetalert2/issues/2107)) ([73c0582](https://github.com/sweetalert2/sweetalert2/commit/73c05821a7b1e3d2e1b0c76b18ab6590fb627a81))
* **sass:** add $swal2-button-* variables ([665b236](https://github.com/sweetalert2/sweetalert2/commit/665b236c3f3fa3d3d19c9494294db909dc911058))

## [10.9.1](https://github.com/sweetalert2/sweetalert2/compare/v10.9.0...v10.9.1) (2020-11-08)


### Bug Fixes

* allow zooming in iOS when modal is shown ([#2104](https://github.com/sweetalert2/sweetalert2/issues/2104)) ([e6c8028](https://github.com/sweetalert2/sweetalert2/commit/e6c80283d1501bcea227c2d2885293ca806a0464))

# [10.9.0](https://github.com/sweetalert2/sweetalert2/compare/v10.8.1...v10.9.0) (2020-10-30)


### Features

* add $swal2-close-button-focus-* variables ([#2099](https://github.com/sweetalert2/sweetalert2/issues/2099)) ([159c95b](https://github.com/sweetalert2/sweetalert2/commit/159c95b5e1a88e823c09da7b12d1788536c1c708))

## [10.8.1](https://github.com/sweetalert2/sweetalert2/compare/v10.8.0...v10.8.1) (2020-10-22)


### Bug Fixes

* add preDeny to params.js ([cc16a38](https://github.com/sweetalert2/sweetalert2/commit/cc16a38cd2ec3eb943a25325349fc59d7dcdeabc))

# [10.8.0](https://github.com/sweetalert2/sweetalert2/compare/v10.7.0...v10.8.0) (2020-10-22)


### Features

* add preDeny ([#2093](https://github.com/sweetalert2/sweetalert2/issues/2093)) ([f378e37](https://github.com/sweetalert2/sweetalert2/commit/f378e371020999b853427fc55cbbf2b96b80effa))

# [10.7.0](https://github.com/sweetalert2/sweetalert2/compare/v10.6.1...v10.7.0) (2020-10-21)


### Features

* add customClass.loader ([#2092](https://github.com/sweetalert2/sweetalert2/issues/2092)) ([5b48086](https://github.com/sweetalert2/sweetalert2/commit/5b48086bdd7483d0746f93f70f33255408c75a2b))

## [10.6.1](https://github.com/sweetalert2/sweetalert2/compare/v10.6.0...v10.6.1) (2020-10-16)


### Bug Fixes

* **types:** make returnInputValueOnDeny optional ([9237bbc](https://github.com/sweetalert2/sweetalert2/commit/9237bbca23b549b98ed35da1d57ec84da98365bf))

# [10.6.0](https://github.com/sweetalert2/sweetalert2/compare/v10.5.1...v10.6.0) (2020-10-15)


### Bug Fixes

* make button colors WCAG compliant ([#2085](https://github.com/sweetalert2/sweetalert2/issues/2085)) ([0b1e4b4](https://github.com/sweetalert2/sweetalert2/commit/0b1e4b48ae284efb0a81437a58f3ce93e1c00085))
* set display: inline block for confirm button ([#2086](https://github.com/sweetalert2/sweetalert2/issues/2086)) ([43fdf17](https://github.com/sweetalert2/sweetalert2/commit/43fdf1732e8838c1a4469f721a6b456a75aae7e6))


### Features

* add returnInputValueOnDeny param ([#2084](https://github.com/sweetalert2/sweetalert2/issues/2084)) ([f0833e8](https://github.com/sweetalert2/sweetalert2/commit/f0833e8ea755bfe6a0c5ecb9d9c297edf12fec57))

## [10.5.1](https://github.com/sweetalert2/sweetalert2/compare/v10.5.0...v10.5.1) (2020-10-13)


### Bug Fixes

* **types:** inputValue can be number or boolean ([#2083](https://github.com/sweetalert2/sweetalert2/issues/2083)) ([fa1ac2b](https://github.com/sweetalert2/sweetalert2/commit/fa1ac2b2ccb7763ed18751fd72c2ce0a1e21498d))

# [10.5.0](https://github.com/sweetalert2/sweetalert2/compare/v10.4.0...v10.5.0) (2020-10-12)


### Features

* add customClass.validationMessage ([#2081](https://github.com/sweetalert2/sweetalert2/issues/2081)) ([76e54e4](https://github.com/sweetalert2/sweetalert2/commit/76e54e4861ce35e8c976f0f45347ade7142b8b03))

# [10.4.0](https://github.com/sweetalert2/sweetalert2/compare/v10.3.7...v10.4.0) (2020-10-11)


### Features

* add `inputLabel` parameter ([#2078](https://github.com/sweetalert2/sweetalert2/issues/2078)) ([a437376](https://github.com/sweetalert2/sweetalert2/commit/a4373763a2cc512408bb8a40c0b7a2c71167e688))

## [10.3.7](https://github.com/sweetalert2/sweetalert2/compare/v10.3.6...v10.3.7) (2020-10-09)


### Bug Fixes

* do not prevent events for Apple Pencil ([#2075](https://github.com/sweetalert2/sweetalert2/issues/2075)) ([88dd4c7](https://github.com/sweetalert2/sweetalert2/commit/88dd4c7d236603f7fce20cf5b19bf40b261debfb))

## [10.3.6](https://github.com/sweetalert2/sweetalert2/compare/v10.3.5...v10.3.6) (2020-10-08)


### Bug Fixes

* wrap progress steps when they aren't fitting one row ([#2074](https://github.com/sweetalert2/sweetalert2/issues/2074)) ([fa695bf](https://github.com/sweetalert2/sweetalert2/commit/fa695bffd9d9e45629e7f84c3e73112764f93f7f))

## [10.3.5](https://github.com/sweetalert2/sweetalert2/compare/v10.3.4...v10.3.5) (2020-09-25)


### Bug Fixes

* remove null coalescing operator ([#2069](https://github.com/sweetalert2/sweetalert2/issues/2069)) ([5145f75](https://github.com/sweetalert2/sweetalert2/commit/5145f75bf6aa698178e2a0728752b3c8f09c140b))

## [10.3.4](https://github.com/sweetalert2/sweetalert2/compare/v10.3.3...v10.3.4) (2020-09-25)


### Bug Fixes

* **types:** move fire<T>(options: SweetAlertOptions<T>) to the top ([#2068](https://github.com/sweetalert2/sweetalert2/issues/2068)) ([20ea88d](https://github.com/sweetalert2/sweetalert2/commit/20ea88dc86b13af7410f82efa7778dc6897443cb))

## [10.3.3](https://github.com/sweetalert2/sweetalert2/compare/v10.3.2...v10.3.3) (2020-09-23)


### Bug Fixes

* add timeout before calling setScrollingVisibility() ([#2066](https://github.com/sweetalert2/sweetalert2/issues/2066)) ([c8c28f7](https://github.com/sweetalert2/sweetalert2/commit/c8c28f794633ab30840475b457719d3c6fb6b70e))

## [10.3.2](https://github.com/sweetalert2/sweetalert2/compare/v10.3.1...v10.3.2) (2020-09-22)


### Bug Fixes

* add 10ms timeout before adding showClass ([#2063](https://github.com/sweetalert2/sweetalert2/issues/2063)) ([fdc89b7](https://github.com/sweetalert2/sweetalert2/commit/fdc89b701074df807e374de376a6ad24cfce9dc4))

## [10.3.1](https://github.com/sweetalert2/sweetalert2/compare/v10.3.0...v10.3.1) (2020-09-21)


### Bug Fixes

* add the opacity workaround and timeout for animating popup ([#2060](https://github.com/sweetalert2/sweetalert2/issues/2060)) ([4362d2b](https://github.com/sweetalert2/sweetalert2/commit/4362d2b21aeb3e409f0e2d9111dd98ad4b8c5ec6))

# [10.3.0](https://github.com/sweetalert2/sweetalert2/compare/v10.2.0...v10.3.0) (2020-09-20)


### Features

* consistent hook names: willOpen, didOpen, didRender, willClose, didClose, didDestroy ([#2057](https://github.com/sweetalert2/sweetalert2/issues/2057)) ([6434fb5](https://github.com/sweetalert2/sweetalert2/commit/6434fb56033b53b765c2ac9f3a768e326568b993))

# [10.2.0](https://github.com/sweetalert2/sweetalert2/compare/v10.1.0...v10.2.0) (2020-09-18)


### Features

* make background and iconColor params updatable ([#2054](https://github.com/sweetalert2/sweetalert2/issues/2054)) ([ed384ab](https://github.com/sweetalert2/sweetalert2/commit/ed384ab1ce9d70882b67b9475cf867397477e41e))

# [10.1.0](https://github.com/sweetalert2/sweetalert2/compare/v10.0.2...v10.1.0) (2020-09-17)


### Features

* add iconColor ([#2052](https://github.com/sweetalert2/sweetalert2/issues/2052)) ([81cb6f9](https://github.com/sweetalert2/sweetalert2/commit/81cb6f9f6d15af653346c7c72d9932ee5074b491))

## [10.0.2](https://github.com/sweetalert2/sweetalert2/compare/v10.0.1...v10.0.2) (2020-09-08)


### Bug Fixes

* padding on .swal2-actions for toasts ([e2a8f6f](https://github.com/sweetalert2/sweetalert2/commit/e2a8f6f9b895122ad0e1c848f64eefe0e45ef61b))

## [10.0.1](https://github.com/sweetalert2/sweetalert2/compare/v10.0.0...v10.0.1) (2020-09-08)


### Bug Fixes

* **scss:** set $swal2-<...>-button-order vars to null ([ef97ba1](https://github.com/sweetalert2/sweetalert2/commit/ef97ba11eac2119dcb0faa995e84151bf2d92100))

# [10.0.0](https://github.com/sweetalert2/sweetalert2/compare/v9.17.2...v10.0.0) (2020-09-07)


### Bug Fixes

* enable buttons in hideLoading ([#2048](https://github.com/sweetalert2/sweetalert2/issues/2048)) ([adcc392](https://github.com/sweetalert2/sweetalert2/commit/adcc3921d406a5970d4ab38ad8f40d2a7a8abf40))


### Features

* add loaderHtml ([#2049](https://github.com/sweetalert2/sweetalert2/issues/2049)) ([5c26b38](https://github.com/sweetalert2/sweetalert2/commit/5c26b3849d38a93b2f75f9b5e2be36f91b1c906e))
* **sass:** add $swal2-<...>-button-order vars ([8f0cf9e](https://github.com/sweetalert2/sweetalert2/commit/8f0cf9ecc6a906ad8582de1c53025ae552d95364))
* add the third DENY button 🎉 ([#2044](https://github.com/sweetalert2/sweetalert2/issues/2044)) ([1ad0f3c](https://github.com/sweetalert2/sweetalert2/commit/1ad0f3c9b75567c267943256b94b3f2308d3de0f))


* BREAKING CHANGE: Separate loader from the confirm button (#2045) ([e049195](https://github.com/sweetalert2/sweetalert2/commit/e049195510f96de39fa375efc9c1820669d89c79)), closes [#2045](https://github.com/sweetalert2/sweetalert2/issues/2045)


### BREAKING CHANGES

* Separate loader from the confirm button

## [9.17.2](https://github.com/sweetalert2/sweetalert2/compare/v9.17.1...v9.17.2) (2020-09-03)


### Bug Fixes

* **types:** add missing params to SweetAlertUpdatableParameters ([#2042](https://github.com/sweetalert2/sweetalert2/issues/2042)) ([7142fad](https://github.com/sweetalert2/sweetalert2/commit/7142fad6a032481415989436390a5ff2ab65c323))

## [9.17.1](https://github.com/sweetalert2/sweetalert2/compare/v9.17.0...v9.17.1) (2020-07-26)


### Bug Fixes

* typo content padding ([#2023](https://github.com/sweetalert2/sweetalert2/issues/2023)) ([e865aef](https://github.com/sweetalert2/sweetalert2/commit/e865aef94eff738c1be9d10b24e934f0f5b4feed))

# [9.17.0](https://github.com/sweetalert2/sweetalert2/compare/v9.16.0...v9.17.0) (2020-07-14)


### Features

* make close button updatable ([#2018](https://github.com/sweetalert2/sweetalert2/issues/2018)) ([911394f](https://github.com/sweetalert2/sweetalert2/commit/911394fb8d4ffe7c3771d254b83305309d6e346f))

# [9.16.0](https://github.com/sweetalert2/sweetalert2/compare/v9.15.3...v9.16.0) (2020-07-14)


### Features

* **styles:** add $swal2-header-padding variable ([#2001](https://github.com/sweetalert2/sweetalert2/issues/2001)) ([11338e6](https://github.com/sweetalert2/sweetalert2/commit/11338e690891ac7ec7bb702abbc9884190350a63))

## [9.15.3](https://github.com/sweetalert2/sweetalert2/compare/v9.15.2...v9.15.3) (2020-07-09)


### Bug Fixes

* url validator to support http://g.co ([#2013](https://github.com/sweetalert2/sweetalert2/issues/2013)) ([8ab6562](https://github.com/sweetalert2/sweetalert2/commit/8ab65628c0e6cd1227bce7d5898a5d77fc5e6f31))

## [9.15.2](https://github.com/sweetalert2/sweetalert2/compare/v9.15.1...v9.15.2) (2020-06-23)


### Bug Fixes

* do not fix scrollbar padding in case body has overflow-y: hidden ([#2006](https://github.com/sweetalert2/sweetalert2/issues/2006)) ([bc90d3c](https://github.com/sweetalert2/sweetalert2/commit/bc90d3ccdb589150eeb52d6b5ce254cb61d758bd))

## [9.15.1](https://github.com/sweetalert2/sweetalert2/compare/v9.15.0...v9.15.1) (2020-06-14)


### Bug Fixes

* do not use Array.find because it's not supported in IE11 ([20526ab](https://github.com/sweetalert2/sweetalert2/commit/20526ab6121087b9ec4d77b09b765f5bcecb6b58))

# [9.15.0](https://github.com/sweetalert2/sweetalert2/compare/v9.14.4...v9.15.0) (2020-06-13)


### Features

* add support for objects containing toPromise method ([#1998](https://github.com/sweetalert2/sweetalert2/issues/1998)) ([0d33441](https://github.com/sweetalert2/sweetalert2/commit/0d3344141c77f4b73d769cb3faa614c917e99f45))

## [9.14.4](https://github.com/sweetalert2/sweetalert2/compare/v9.14.3...v9.14.4) (2020-06-09)


### Bug Fixes

* **types:** minor changes ([#1997](https://github.com/sweetalert2/sweetalert2/issues/1997)) ([6ece962](https://github.com/sweetalert2/sweetalert2/commit/6ece962cc8cfd05554fe6a9f37625cbb50fd8b06))

## [9.14.3](https://github.com/sweetalert2/sweetalert2/compare/v9.14.2...v9.14.3) (2020-06-08)


### Bug Fixes

* **types:** remove the readonly modifier from 'SweetAlertOptions' ([#1996](https://github.com/sweetalert2/sweetalert2/issues/1996)) ([12fbea0](https://github.com/sweetalert2/sweetalert2/commit/12fbea0312ff3293b19d2e0e137e2aa53cd27e84))

## [9.14.2](https://github.com/sweetalert2/sweetalert2/compare/v9.14.1...v9.14.2) (2020-06-06)


### Bug Fixes

* add bottom padding to container for iOS Safari ([#1993](https://github.com/sweetalert2/sweetalert2/issues/1993)) ([1378a78](https://github.com/sweetalert2/sweetalert2/commit/1378a78a472805407ab711f473d6e683420dea34))

## [9.14.1](https://github.com/sweetalert2/sweetalert2/compare/v9.14.0...v9.14.1) (2020-06-06)


### Bug Fixes

* progressStepsDistance ([#1995](https://github.com/sweetalert2/sweetalert2/issues/1995)) ([1c61cfe](https://github.com/sweetalert2/sweetalert2/commit/1c61cfe38a7b3dedeacf87a7095c4ebdbe12b1ff))

# [9.14.0](https://github.com/sweetalert2/sweetalert2/compare/v9.13.4...v9.14.0) (2020-05-30)


### Features

* **input/select:** add support to <optgroup> in inputOptions  ([#1985](https://github.com/sweetalert2/sweetalert2/issues/1985)) ([0659d0e](https://github.com/sweetalert2/sweetalert2/commit/0659d0eb59db5d78816134a2b1587e35cb87a9e3)), closes [#1589](https://github.com/sweetalert2/sweetalert2/issues/1589)

## [9.13.4](https://github.com/sweetalert2/sweetalert2/compare/v9.13.3...v9.13.4) (2020-05-29)


### Bug Fixes

* **types:** add missing prefix to UpdatableParameters ([#1984](https://github.com/sweetalert2/sweetalert2/issues/1984)) ([26d037e](https://github.com/sweetalert2/sweetalert2/commit/26d037ee8da074a6da3a8298a8ee0ec0d6c52c21))

## [9.13.3](https://github.com/sweetalert2/sweetalert2/compare/v9.13.2...v9.13.3) (2020-05-29)


### Bug Fixes

* **types:** improve type inference and correct some return types ([#1983](https://github.com/sweetalert2/sweetalert2/issues/1983)) ([d2e47cd](https://github.com/sweetalert2/sweetalert2/commit/d2e47cd72eec949b9ed1375984ae6d65cd8bf055))

## [9.13.2](https://github.com/sweetalert2/sweetalert2/compare/v9.13.1...v9.13.2) (2020-05-28)


### Bug Fixes

* **types:** support for generic types in interfaces and methods ([#1981](https://github.com/sweetalert2/sweetalert2/issues/1981)) ([146309c](https://github.com/sweetalert2/sweetalert2/commit/146309c2024d92ce04941bd30ae43fd54a401d86))

## [9.13.1](https://github.com/sweetalert2/sweetalert2/compare/v9.13.0...v9.13.1) (2020-05-21)


### Bug Fixes

* do not set style="display: flex" on image ([#1977](https://github.com/sweetalert2/sweetalert2/issues/1977)) ([8fc54e7](https://github.com/sweetalert2/sweetalert2/commit/8fc54e7ef163826a9b1a4fee31070e90eb9fdf4b))

# [9.13.0](https://github.com/sweetalert2/sweetalert2/compare/v9.12.0...v9.13.0) (2020-05-21)


### Features

* add isConfirmed and isDismissed to SweetAlertResult ([#1976](https://github.com/sweetalert2/sweetalert2/issues/1976)) ([8fc85f3](https://github.com/sweetalert2/sweetalert2/commit/8fc85f39c1f118a1da2ee26b8c83ba22e394ceba))

# [9.12.0](https://github.com/sweetalert2/sweetalert2/compare/v9.11.0...v9.12.0) (2020-05-20)


### Features

* make onClose onAfterClose onDestroy updatable ([#1974](https://github.com/sweetalert2/sweetalert2/issues/1974)) ([91700e7](https://github.com/sweetalert2/sweetalert2/commit/91700e74dbea701abf48c7245d5eee862f3be44c))

# [9.11.0](https://github.com/sweetalert2/sweetalert2/compare/v9.10.13...v9.11.0) (2020-05-19)


### Features

* make footer updatable ([#1969](https://github.com/sweetalert2/sweetalert2/issues/1969)) ([acd2b8a](https://github.com/sweetalert2/sweetalert2/commit/acd2b8a06cec766ea5b26cca671da0246870c122))

## [9.10.13](https://github.com/sweetalert2/sweetalert2/compare/v9.10.12...v9.10.13) (2020-05-11)


### Bug Fixes

* loader color on update ([#1958](https://github.com/sweetalert2/sweetalert2/issues/1958)) ([a2c130d](https://github.com/sweetalert2/sweetalert2/commit/a2c130df2d5cdc9e651ff586fbb2898a7b5d2540))

## [9.10.12](https://github.com/sweetalert2/sweetalert2/compare/v9.10.11...v9.10.12) (2020-04-14)


### Bug Fixes

* perform container.scrollTop = 0 asyncronously ([#1947](https://github.com/sweetalert2/sweetalert2/issues/1947)) ([5674005](https://github.com/sweetalert2/sweetalert2/commit/56740050414378e42ef377b1db565484d942f501))

## [9.10.11](https://github.com/sweetalert2/sweetalert2/compare/v9.10.10...v9.10.11) (2020-04-13)


### Bug Fixes

* scrollable content in iOS ([#1945](https://github.com/sweetalert2/sweetalert2/issues/1945)) ([87d9884](https://github.com/sweetalert2/sweetalert2/commit/87d9884908de302541fe0f3a19ee5099f2a1c6b5))

## [9.10.10](https://github.com/sweetalert2/sweetalert2/compare/v9.10.9...v9.10.10) (2020-04-09)


### Bug Fixes

* loader, color: transparent ([65642fc](https://github.com/sweetalert2/sweetalert2/commit/65642fc8837ab27e350645c767f5edfcd21d11cb)), closes [#1941](https://github.com/sweetalert2/sweetalert2/issues/1941)

## [9.10.9](https://github.com/sweetalert2/sweetalert2/compare/v9.10.8...v9.10.9) (2020-04-02)


### Bug Fixes

* getQueueStep() when popup is closed ([#1936](https://github.com/sweetalert2/sweetalert2/issues/1936)) ([ca3f3f4](https://github.com/sweetalert2/sweetalert2/commit/ca3f3f48da15482d9701465924494b699a80f207))

## [9.10.8](https://github.com/sweetalert2/sweetalert2/compare/v9.10.7...v9.10.8) (2020-03-31)


### Bug Fixes

* take <head> into account when parsing html with DOMParser ([#1934](https://github.com/sweetalert2/sweetalert2/issues/1934)) ([92eec64](https://github.com/sweetalert2/sweetalert2/commit/92eec64d5f81e0a67fe7865d03ed3497fe8275f4))

## [9.10.7](https://github.com/sweetalert2/sweetalert2/compare/v9.10.6...v9.10.7) (2020-03-28)


### Bug Fixes

* use DOMParset only if html is not empty ([#1931](https://github.com/sweetalert2/sweetalert2/issues/1931)) ([54463ec](https://github.com/sweetalert2/sweetalert2/commit/54463ec87637581a65147967bb4d55f1e123c9f6)), closes [/github.com/sweetalert2/sweetalert2/pull/1930#issuecomment-605412269](https://github.com//github.com/sweetalert2/sweetalert2/pull/1930/issues/issuecomment-605412269)
* use DOMParset to secure setting innerHTML ([#1930](https://github.com/sweetalert2/sweetalert2/issues/1930)) ([18c5a63](https://github.com/sweetalert2/sweetalert2/commit/18c5a63fe585053f31c85ed2fb17945aea3b334b))

## [9.10.6](https://github.com/sweetalert2/sweetalert2/compare/v9.10.5...v9.10.6) (2020-03-24)


### Bug Fixes

* revert "fix: use global to detect nodejs env ([#1923](https://github.com/sweetalert2/sweetalert2/issues/1923))" ([bce912d](https://github.com/sweetalert2/sweetalert2/commit/bce912d1bbd363da0734536fc1d672f08ed62983)), closes [#1927](https://github.com/sweetalert2/sweetalert2/issues/1927)

## [9.10.5](https://github.com/sweetalert2/sweetalert2/compare/v9.10.4...v9.10.5) (2020-03-22)


### Bug Fixes

* disable animation more convinient ([#1925](https://github.com/sweetalert2/sweetalert2/issues/1925)) ([01e1fb1](https://github.com/sweetalert2/sweetalert2/commit/01e1fb11160cf26bd3fed835584703aeff7e4fd5))

## [9.10.4](https://github.com/sweetalert2/sweetalert2/compare/v9.10.3...v9.10.4) (2020-03-21)


### Bug Fixes

* **a11y:** fix missing outline in Chrome ([7371fea](https://github.com/sweetalert2/sweetalert2/commit/7371feab405cbdeb1b5320497a928c42533eef1a))

## [9.10.3](https://github.com/sweetalert2/sweetalert2/compare/v9.10.2...v9.10.3) (2020-03-19)


### Bug Fixes

* use global to detect nodejs env ([#1923](https://github.com/sweetalert2/sweetalert2/issues/1923)) ([058dee1](https://github.com/sweetalert2/sweetalert2/commit/058dee1a7c1bd220319f4ff7da206aded7e5259a))

## [9.10.2](https://github.com/sweetalert2/sweetalert2/compare/v9.10.1...v9.10.2) (2020-03-16)


### Bug Fixes

* add timer-progress-bar-container ([#1919](https://github.com/sweetalert2/sweetalert2/issues/1919)) ([c7c469e](https://github.com/sweetalert2/sweetalert2/commit/c7c469eb7e4bfbe88d6ba857668a2f04938687ad))

## [9.10.1](https://github.com/sweetalert2/sweetalert2/compare/v9.10.0...v9.10.1) (2020-03-15)


### Bug Fixes

* setup timer after the popup is opened ([#1917](https://github.com/sweetalert2/sweetalert2/issues/1917)) ([7e24824](https://github.com/sweetalert2/sweetalert2/commit/7e248246535f9f0bc7333dcf30ebdb9c15ad5eb2))
* **styles:** add border-bottom-radius to timer-progress-bar ([32ff38f](https://github.com/sweetalert2/sweetalert2/commit/32ff38fe26cbc1cea79e9dad36d4188592afb46f))

# [9.10.0](https://github.com/sweetalert2/sweetalert2/compare/v9.9.0...v9.10.0) (2020-03-09)


### Features

* make hideClass updatable ([#1912](https://github.com/sweetalert2/sweetalert2/issues/1912)) ([06fa983](https://github.com/sweetalert2/sweetalert2/commit/06fa9835766d45beae380b9d8026b46d6357d011))

# [9.9.0](https://github.com/sweetalert2/sweetalert2/compare/v9.8.2...v9.9.0) (2020-03-07)


### Features

* **scss:** add $swal2-close-button-align-items and $swal2-close-button-justify-content vars ([fdf12c1](https://github.com/sweetalert2/sweetalert2/commit/fdf12c13373c31ee2463ea05eff85a97d71d1be1))

## [9.8.2](https://github.com/sweetalert2/sweetalert2/compare/v9.8.1...v9.8.2) (2020-02-22)


### Bug Fixes

* do not animate backdrop for queues ([#1900](https://github.com/sweetalert2/sweetalert2/issues/1900)) ([ae15307](https://github.com/sweetalert2/sweetalert2/commit/ae15307f1a36d5d2fc7387ed20add63b1af74487))

## [9.8.1](https://github.com/sweetalert2/sweetalert2/compare/v9.8.0...v9.8.1) (2020-02-21)


### Bug Fixes

* do not start animating timerProgressBar if timer is stopped ([#1898](https://github.com/sweetalert2/sweetalert2/issues/1898)) ([c4546bc](https://github.com/sweetalert2/sweetalert2/commit/c4546bc482b7fb295905a7a498a096c70a152cf7))

# [9.8.0](https://github.com/sweetalert2/sweetalert2/compare/v9.7.2...v9.8.0) (2020-02-21)


### Features

* **api:** expose the getTimerProgressBar method ([#1897](https://github.com/sweetalert2/sweetalert2/issues/1897)) ([e48ab48](https://github.com/sweetalert2/sweetalert2/commit/e48ab4840e18eb7d0b87c691ad18403ea39e19e7))

## [9.7.2](https://github.com/sweetalert2/sweetalert2/compare/v9.7.1...v9.7.2) (2020-02-07)


### Bug Fixes

* **types:** add getHeader() ([#1883](https://github.com/sweetalert2/sweetalert2/issues/1883)) ([f7d467a](https://github.com/sweetalert2/sweetalert2/commit/f7d467a8ff634e8d4e9537c936a3b2d41956e04d))

## [9.7.1](https://github.com/sweetalert2/sweetalert2/compare/v9.7.0...v9.7.1) (2020-01-28)


### Bug Fixes

* polish success icon for perfect rendering in Safari (fix [#1876](https://github.com/sweetalert2/sweetalert2/issues/1876)) ([fb9fe38](https://github.com/sweetalert2/sweetalert2/commit/fb9fe383d6247dda27d8301772c3e295c3fb223d))

# [9.7.0](https://github.com/sweetalert2/sweetalert2/compare/v9.6.1...v9.7.0) (2020-01-22)


### Features

* add onDestroy callback ([#1872](https://github.com/sweetalert2/sweetalert2/issues/1872)) ([97de150](https://github.com/sweetalert2/sweetalert2/commit/97de150e78edcb38a9261b8ec7890feebc8aa487))

## [9.6.1](https://github.com/sweetalert2/sweetalert2/compare/v9.6.0...v9.6.1) (2020-01-20)


### Bug Fixes

* handle objects better ([#1873](https://github.com/sweetalert2/sweetalert2/issues/1873)) ([5385db8](https://github.com/sweetalert2/sweetalert2/commit/5385db8fade488648a51b64735ef6670a92949d4))

# [9.6.0](https://github.com/sweetalert2/sweetalert2/compare/v9.5.4...v9.6.0) (2020-01-15)


### Features

* make allowOutsideClick and allowEscapeKey updatable ([#1867](https://github.com/sweetalert2/sweetalert2/issues/1867)) ([810d291](https://github.com/sweetalert2/sweetalert2/commit/810d2917724e85c0a528816fc39064bccd046bb0))

## [9.5.4](https://github.com/sweetalert2/sweetalert2/compare/v9.5.3...v9.5.4) (2019-12-27)


### Bug Fixes

* swalOpenAnimationFinished ([#1859](https://github.com/sweetalert2/sweetalert2/issues/1859)) ([b525149](https://github.com/sweetalert2/sweetalert2/commit/b5251491a5b6979eaf6117d9c3294b639649e13e))

## [9.5.3](https://github.com/sweetalert2/sweetalert2/compare/v9.5.2...v9.5.3) (2019-12-10)


### Bug Fixes

* fire swalOpenAnimationFinished() only when popup's animation is finished ([#1845](https://github.com/sweetalert2/sweetalert2/issues/1845)) ([ebcb2b8](https://github.com/sweetalert2/sweetalert2/commit/ebcb2b8831b8f3488a6071c0fc21111c764f8efe))

## [9.5.2](https://github.com/sweetalert2/sweetalert2/compare/v9.5.1...v9.5.2) (2019-12-09)


### Bug Fixes

* do not re-add popup's showClass ([7922360](https://github.com/sweetalert2/sweetalert2/commit/7922360163d76ebff7529e244be874493afccc9c))

## [9.5.1](https://github.com/sweetalert2/sweetalert2/compare/v9.5.0...v9.5.1) (2019-12-09)


### Bug Fixes

* make icon classes op popup different from classes on icons ([#1844](https://github.com/sweetalert2/sweetalert2/issues/1844)) ([1ae23fc](https://github.com/sweetalert2/sweetalert2/commit/1ae23fca7f3791ecbba44094721b08ebd7ef604f))

# [9.5.0](https://github.com/sweetalert2/sweetalert2/compare/v9.4.3...v9.5.0) (2019-12-09)


### Features

* add icon class to popup ([#1843](https://github.com/sweetalert2/sweetalert2/issues/1843)) ([1dd00af](https://github.com/sweetalert2/sweetalert2/commit/1dd00af941e4f909cb2a9236db94747c1c6c3e92))

## [9.4.3](https://github.com/sweetalert2/sweetalert2/compare/v9.4.2...v9.4.3) (2019-12-03)


### Bug Fixes

* **types:** export input, grow and position options types ([#1837](https://github.com/sweetalert2/sweetalert2/issues/1837)) ([5e1cf62](https://github.com/sweetalert2/sweetalert2/commit/5e1cf62d404fc4d0da621e668c7e9d390c62c74a))

## [9.4.2](https://github.com/sweetalert2/sweetalert2/compare/v9.4.1...v9.4.2) (2019-12-03)


### Bug Fixes

* progress steps and getQueueStep() API method ([#1836](https://github.com/sweetalert2/sweetalert2/issues/1836)) ([0f9fdde](https://github.com/sweetalert2/sweetalert2/commit/0f9fdde391fe677b136195ecc80b1d9c8b887d8c))

## [9.4.1](https://github.com/sweetalert2/sweetalert2/compare/v9.4.0...v9.4.1) (2019-12-01)


### Bug Fixes

* default values null -> undefined ([#1834](https://github.com/sweetalert2/sweetalert2/issues/1834)) ([fef4cf5](https://github.com/sweetalert2/sweetalert2/commit/fef4cf53b8a69565fdf00877401dd33ad6d4bf2c))

# [9.4.0](https://github.com/sweetalert2/sweetalert2/compare/v9.3.17...v9.4.0) (2019-11-23)


### Features

* add getHtmlContainer() getter ([#1828](https://github.com/sweetalert2/sweetalert2/issues/1828)) ([6908c3b](https://github.com/sweetalert2/sweetalert2/commit/6908c3b722f33a3595216fb9dde6ab374a688206))

## [9.3.17](https://github.com/sweetalert2/sweetalert2/compare/v9.3.16...v9.3.17) (2019-11-21)


### Bug Fixes

* do not fail when hideLoading() without popup ([2ada37c](https://github.com/sweetalert2/sweetalert2/commit/2ada37c1b5a0a9d05a2902ba82fd071002d5dd09))

## [9.3.16](https://github.com/sweetalert2/sweetalert2/compare/v9.3.15...v9.3.16) (2019-11-19)


### Bug Fixes

* animate popup right after showing it ([#1826](https://github.com/sweetalert2/sweetalert2/issues/1826)) ([cf13990](https://github.com/sweetalert2/sweetalert2/commit/cf139905449e10275d137fa7b027cda95f8eec45))

## [9.3.15](https://github.com/sweetalert2/sweetalert2/compare/v9.3.14...v9.3.15) (2019-11-19)


### Bug Fixes

* hasClass multiple classes support for IE11 ([bd4eab5](https://github.com/sweetalert2/sweetalert2/commit/bd4eab56d94e8f01615157c12ffcdd529698ff03))
* revert "fix: add showClass asyncronously to popup (IE11)" ([6cb66cc](https://github.com/sweetalert2/sweetalert2/commit/6cb66ccbe1a246877a78436dd201afbae60154f1))

## [9.3.14](https://github.com/sweetalert2/sweetalert2/compare/v9.3.13...v9.3.14) (2019-11-19)


### Bug Fixes

* measure scrollbar ([83bcdf3](https://github.com/sweetalert2/sweetalert2/commit/83bcdf33acd2db15168d18743d71997aea76d6dd))

## [9.3.13](https://github.com/sweetalert2/sweetalert2/compare/v9.3.12...v9.3.13) (2019-11-18)


### Bug Fixes

* add showClass asyncronously to popup (IE11) ([8aed623](https://github.com/sweetalert2/sweetalert2/commit/8aed62350e032393214651f45c085dbf5d798140))

## [9.3.12](https://github.com/sweetalert2/sweetalert2/compare/v9.3.11...v9.3.12) (2019-11-18)


### Bug Fixes

* **types:** simplify Swal.fire(title, message, icon) back ([#1823](https://github.com/sweetalert2/sweetalert2/issues/1823)) ([0cc40ff](https://github.com/sweetalert2/sweetalert2/commit/0cc40fff1956979869fee58261255e9d94fb1688))

## [9.3.11](https://github.com/sweetalert2/sweetalert2/compare/v9.3.10...v9.3.11) (2019-11-15)


### Bug Fixes

* use $swal2-background in $swal2-button-focus-box-shadow ([bef3d86](https://github.com/sweetalert2/sweetalert2/commit/bef3d86ce450d4380d567224e74c65fb1363dd96))
* use $swal2-background in $swal2-toast-button-focus-box-shadow ([2da88c2](https://github.com/sweetalert2/sweetalert2/commit/2da88c29cf53405be0d4f6287b345e975d11cb79))

## [9.3.10](https://github.com/sweetalert2/sweetalert2/compare/v9.3.9...v9.3.10) (2019-11-15)


### Bug Fixes

* **ci:** fix semantic-release step ([fcf57b9](https://github.com/sweetalert2/sweetalert2/commit/fcf57b9b82d9a7cd873d9a6a2fce2283ea3223c8))
* **ci:** use yarn for bundlewatch ([effa758](https://github.com/sweetalert2/sweetalert2/commit/effa758a1e88ee829af2559709cb90c4ea4ab17e))

## [9.3.9](https://github.com/sweetalert2/sweetalert2/compare/v9.3.8...v9.3.9) (2019-11-15)


### Bug Fixes

* add showClass.popup in renderPopup() ([#1820](https://github.com/sweetalert2/sweetalert2/issues/1820)) ([38b5965](https://github.com/sweetalert2/sweetalert2/commit/38b596574590a36c859842fbba47a904d90cf91c))

## [9.3.8](https://github.com/sweetalert2/sweetalert2/compare/v9.3.7...v9.3.8) (2019-11-15)


### Bug Fixes

* updatable params ([#1819](https://github.com/sweetalert2/sweetalert2/issues/1819)) ([42736bc](https://github.com/sweetalert2/sweetalert2/commit/42736bce35c993a3c6afab52ff6f9a6ff6269121))

## [9.3.7](https://github.com/sweetalert2/sweetalert2/compare/v9.3.6...v9.3.7) (2019-11-15)


### Bug Fixes

* add $swal2-toast-background ([8ac68f1](https://github.com/sweetalert2/sweetalert2/commit/8ac68f1eaac2de37023141880fb641d7c62ef688))
* use $swal2-background for range, radio, checkbox background ([6af549b](https://github.com/sweetalert2/sweetalert2/commit/6af549b8c4d00e30b4f857ddc493170fe2ea6f94))

## [9.3.6](https://github.com/sweetalert2/sweetalert2/compare/v9.3.5...v9.3.6) (2019-11-14)


### Bug Fixes

* add $swal2-button-focus-box-shadow ([#1811](https://github.com/sweetalert2/sweetalert2/issues/1811)) ([2a49074](https://github.com/sweetalert2/sweetalert2/commit/2a4907417b643d55d47e81dcc63c4042453c5c1b))

## [9.3.5](https://github.com/sweetalert2/sweetalert2/compare/v9.3.4...v9.3.5) (2019-11-13)


### Bug Fixes

* use inline-block for confirm button in showLoading() ([#1810](https://github.com/sweetalert2/sweetalert2/issues/1810)) ([c876d13](https://github.com/sweetalert2/sweetalert2/commit/c876d133a35f71feb1c73a09b777d9534e48bf8b))

## [9.3.4](https://github.com/sweetalert2/sweetalert2/compare/v9.3.3...v9.3.4) (2019-11-12)


### Bug Fixes

* "funding" field can't be a string even though docs says so ([604f3d2](https://github.com/sweetalert2/sweetalert2/commit/604f3d27e86c7a7d9fd154f6750c3a90c6251579))

## [9.3.3](https://github.com/sweetalert2/sweetalert2/compare/v9.3.2...v9.3.3) (2019-11-12)


### Bug Fixes

* add "funding" field to package.json ([04236fb](https://github.com/sweetalert2/sweetalert2/commit/04236fb072adcfe149dadb989772461814e374e3))

## [9.3.2](https://github.com/sweetalert2/sweetalert2/compare/v9.3.1...v9.3.2) (2019-11-12)


### Bug Fixes

* reset timer progress bar on Swal.increaseTimer() ([#1807](https://github.com/sweetalert2/sweetalert2/issues/1807)) ([604feb8](https://github.com/sweetalert2/sweetalert2/commit/604feb86b9b9f2370ac85d5f8313b6d33b6356df))

## [9.3.1](https://github.com/sweetalert2/sweetalert2/compare/v9.3.0...v9.3.1) (2019-11-11)


### Bug Fixes

* stop and resume timer progress bar ([#1806](https://github.com/sweetalert2/sweetalert2/issues/1806)) ([a8cf8c5](https://github.com/sweetalert2/sweetalert2/commit/a8cf8c51cbbe93344927619b836c208fca4fe158))

# [9.3.0](https://github.com/sweetalert2/sweetalert2/compare/v9.2.0...v9.3.0) (2019-11-10)


### Features

* add timerProgressBar ([#1805](https://github.com/sweetalert2/sweetalert2/issues/1805)) ([d49cbe5](https://github.com/sweetalert2/sweetalert2/commit/d49cbe522242c6445e7ed731ad2c2d70980e292c))

# [9.2.0](https://github.com/sweetalert2/sweetalert2/compare/v9.1.6...v9.2.0) (2019-11-09)


### Features

* support HTMLElement and JQuery in shorthand ([#1804](https://github.com/sweetalert2/sweetalert2/issues/1804)) ([9318f79](https://github.com/sweetalert2/sweetalert2/commit/9318f79174a3c26e44c15ddb051c3ec1e2367b0b))

## [9.1.6](https://github.com/sweetalert2/sweetalert2/compare/v9.1.5...v9.1.6) (2019-11-08)


### Bug Fixes

* **types:** add missing version type ([10c4136](https://github.com/sweetalert2/sweetalert2/commit/10c41361c53392dfee683980b213cca6eaf49d89))

## [9.1.5](https://github.com/sweetalert2/sweetalert2/compare/v9.1.4...v9.1.5) (2019-11-05)


### Bug Fixes

* .swal2-icon-content for toasts ([941b900](https://github.com/sweetalert2/sweetalert2/commit/941b900cfdecd5ad12c14d21f6e69757b84104f4))

## [9.1.4](https://github.com/sweetalert2/sweetalert2/compare/v9.1.3...v9.1.4) (2019-11-05)


### Bug Fixes

* toast success icon (fixes [#1797](https://github.com/sweetalert2/sweetalert2/issues/1797)) ([9e15867](https://github.com/sweetalert2/sweetalert2/commit/9e1586737d6bd227c7a30d92999942d32caab87e))

## [9.1.3](https://github.com/sweetalert2/sweetalert2/compare/v9.1.2...v9.1.3) (2019-11-05)


### Bug Fixes

* remove default backdrop background ([5027076](https://github.com/sweetalert2/sweetalert2/commit/50270767cd6b99478bd33c9ba5a9d6244b3a34a5))

## [9.1.2](https://github.com/sweetalert2/sweetalert2/compare/v9.1.1...v9.1.2) (2019-11-05)


### Bug Fixes

* default backdrop background ([501cab3](https://github.com/sweetalert2/sweetalert2/commit/501cab3f4290aea13d9c21e0d2dc9cdbe96dd782))

## [9.1.1](https://github.com/sweetalert2/sweetalert2/compare/v9.1.0...v9.1.1) (2019-11-05)


### Bug Fixes

* apply $swal2-backdrop to background instead of background-color ([8c27e1a](https://github.com/sweetalert2/sweetalert2/commit/8c27e1ad31b4d0d5cc02e1bc9c7c57498d60c9e2))

# [9.1.0](https://github.com/sweetalert2/sweetalert2/compare/v9.0.2...v9.1.0) (2019-11-05)


### Features

* **scss:** add $swal2-icon-animations ([897b20b](https://github.com/sweetalert2/sweetalert2/commit/897b20b2d1a3b5d586e70188da17be0f8af8f0f1))

## [9.0.2](https://github.com/sweetalert2/sweetalert2/compare/v9.0.1...v9.0.2) (2019-11-04)


### Bug Fixes

* **types:** add missing iconHtml ([6f7f316](https://github.com/sweetalert2/sweetalert2/commit/6f7f3162c0ea2c6f6f5b8b8f81d9c002f02e16db))

## [9.0.1](https://github.com/sweetalert2/sweetalert2/compare/v9.0.0...v9.0.1) (2019-11-04)


### Bug Fixes

* icon when passing it as third string argument ([6ad3aa5](https://github.com/sweetalert2/sweetalert2/commit/6ad3aa5354eb5e91afc2268f035267bb8b6b6dd6))

# [9.0.0](https://github.com/sweetalert2/sweetalert2/compare/v8.19.0...v9.0.0) (2019-11-04)


* BREAKING CHANGE: remove .swal2-arabic-question-mark, add iconHtml param ([f73dcba](https://github.com/sweetalert2/sweetalert2/commit/f73dcba787939877579fed7a1221d44b310079bc)), closes [#1672](https://github.com/sweetalert2/sweetalert2/issues/1672) [#1532](https://github.com/sweetalert2/sweetalert2/issues/1532)
* BREAKING CHANGE: rename 'type' param to 'icon' ([fcaabee](https://github.com/sweetalert2/sweetalert2/commit/fcaabee80993bdf34d4bcc85faee0eb2b132947c))
* BREAKING CHANGE: Stop disabling the Cancel button when in showLoading() ([3668055](https://github.com/sweetalert2/sweetalert2/commit/3668055a128526ca0ae1bf168c7206aedfe2985b)), closes [#1501](https://github.com/sweetalert2/sweetalert2/issues/1501)
* BREAKING CHANGE: remove setProgressSteps(), showProgressSteps(), hideProgressSteps() ([53d9106](https://github.com/sweetalert2/sweetalert2/commit/53d91066647d13ff71634d976c904046ac22f8cc)), closes [#1507](https://github.com/sweetalert2/sweetalert2/issues/1507) [#1673](https://github.com/sweetalert2/sweetalert2/issues/1673)
* BREAKING CHANGE: remove disableConfirmButton() and enableConfirmButton() ([8ebbcaf](https://github.com/sweetalert2/sweetalert2/commit/8ebbcaff4024416cbe5553e1c3f4b0811bafe050))
* BREAKING CHANGE: remove inputClass ([ee7e392](https://github.com/sweetalert2/sweetalert2/commit/ee7e392998c62e04d7256be9a240c6d509373a0e))
* BREAKING CHANGE: remove imageClass ([2594115](https://github.com/sweetalert2/sweetalert2/commit/2594115bf7e0940eaf9f3d74f195dbff9d5c2fce))
* BREAKING CHANGE: remove confirmButtonClass and cancelButtonClass ([5276cfd](https://github.com/sweetalert2/sweetalert2/commit/5276cfd1f6a40ce5c510e94dc8840bac6a54e4de))
* BREAKING CHANGE: remove customContainerClass ([c04782c](https://github.com/sweetalert2/sweetalert2/commit/c04782c1ae00ffc8150afb23b9510c400b78f0b5))
* BREAKING CHANGE: remove .swal2-shown from .swal2-container, add 'backdrop' to showClass and hideClass ([c3cbb74](https://github.com/sweetalert2/sweetalert2/commit/c3cbb741fe0159bb2d452558e40553407a0ad913))
* BREAKING CHANGE: replace animation with showClass and hideClass params ([f2153cb](https://github.com/sweetalert2/sweetalert2/commit/f2153cbfa3da01a80db4e1c986c4a94e9cfbfad0)), closes [#1193](https://github.com/sweetalert2/sweetalert2/issues/1193) [#654](https://github.com/sweetalert2/sweetalert2/issues/654) [#650](https://github.com/sweetalert2/sweetalert2/issues/650) [#761](https://github.com/sweetalert2/sweetalert2/issues/761)


### Features

* **api:** add 'icon' to showClass and hideClass ([7c4b324](https://github.com/sweetalert2/sweetalert2/commit/7c4b324c7c649d897db88e21f0de9326e9858d6e))


### BREAKING CHANGES

* remove .swal2-arabic-question-mark, add iconHtml param
* rename 'type' param to 'icon'
* Stop disabling the Cancel button when in showLoading()
* remove setProgressSteps(), showProgressSteps(), hideProgressSteps()
* remove disableConfirmButton() and enableConfirmButton()
* remove inputClass
* remove imageClass
* remove confirmButtonClass and cancelButtonClass
* remove customContainerClass
* remove .swal2-shown from .swal2-container, add 'backdrop' to showClass and hideClass
* replace animation with showClass and hideClass params

# [8.19.0](https://github.com/sweetalert2/sweetalert2/compare/v8.18.7...v8.19.0) (2019-11-02)


### Features

* **scss:** add $swal2-border ([0fdf5ba](https://github.com/sweetalert2/sweetalert2/commit/0fdf5ba6813f27695b6d6654484b51eb67c03d62))

## [8.18.7](https://github.com/sweetalert2/sweetalert2/compare/v8.18.6...v8.18.7) (2019-11-01)


### Bug Fixes

* iOS/iPadOS 13 detection ([#1789](https://github.com/sweetalert2/sweetalert2/issues/1789)) ([67e99e9](https://github.com/sweetalert2/sweetalert2/commit/67e99e905a2f45a6305d249575ea65480b45f0c4))

## [8.18.6](https://github.com/sweetalert2/sweetalert2/compare/v8.18.5...v8.18.6) (2019-10-23)


### Bug Fixes

* set the default value for zoom to null ([#1783](https://github.com/sweetalert2/sweetalert2/issues/1783)) ([36b7346](https://github.com/sweetalert2/sweetalert2/commit/36b7346524a7838c9517055d9fcf293b69c6d4d9))

## [8.18.5](https://github.com/sweetalert2/sweetalert2/compare/v8.18.4...v8.18.5) (2019-10-18)


### Bug Fixes

* throw warning when calling update() for closing popup ([#1779](https://github.com/sweetalert2/sweetalert2/issues/1779)) ([69d737e](https://github.com/sweetalert2/sweetalert2/commit/69d737e0ba783ed59f56cee31cf651fa3d339c1e))

## [8.18.4](https://github.com/sweetalert2/sweetalert2/compare/v8.18.3...v8.18.4) (2019-10-16)


### Bug Fixes

* **types:** do not use SweetAlertArrayOptions in fire() definition ([#1775](https://github.com/sweetalert2/sweetalert2/issues/1775)) ([893eee7](https://github.com/sweetalert2/sweetalert2/commit/893eee7ab6993013fb28337ff6fdf69f78d4ee9f))

## [8.18.3](https://github.com/sweetalert2/sweetalert2/compare/v8.18.2...v8.18.3) (2019-10-09)


### Bug Fixes

* apply customClass only to visible input ([#1767](https://github.com/sweetalert2/sweetalert2/issues/1767)) ([98de5fb](https://github.com/sweetalert2/sweetalert2/commit/98de5fb009923d1885a2bb437deed7746820e058))

## [8.18.2](https://github.com/sweetalert2/sweetalert2/compare/v8.18.1...v8.18.2) (2019-10-09)


### Bug Fixes

* **types:** getInput() returns HTMLInputElement ([#1766](https://github.com/sweetalert2/sweetalert2/issues/1766)) ([c9916da](https://github.com/sweetalert2/sweetalert2/commit/c9916da081c1dfdc48e02422b3af12aef306586d))

## [8.18.1](https://github.com/sweetalert2/sweetalert2/compare/v8.18.0...v8.18.1) (2019-10-07)


### Bug Fixes

* get file result for multiple file type input ([#1759](https://github.com/sweetalert2/sweetalert2/issues/1759)) ([cf00614](https://github.com/sweetalert2/sweetalert2/commit/cf00614))

# [8.18.0](https://github.com/sweetalert2/sweetalert2/compare/v8.17.6...v8.18.0) (2019-09-30)


### Features

* **scss:** add $swal2-close-button-font-family and $swal2-button-focus-background-color variables ([#1753](https://github.com/sweetalert2/sweetalert2/issues/1753)) ([bc1da42](https://github.com/sweetalert2/sweetalert2/commit/bc1da42))

## [8.17.6](https://github.com/sweetalert2/sweetalert2/compare/v8.17.5...v8.17.6) (2019-09-19)


### Bug Fixes

* throw warning about unexpected type of customClass ([#1743](https://github.com/sweetalert2/sweetalert2/issues/1743)) ([102bd03](https://github.com/sweetalert2/sweetalert2/commit/102bd03))

## [8.17.5](https://github.com/sweetalert2/sweetalert2/compare/v8.17.4...v8.17.5) (2019-09-19)


### Bug Fixes

* remove superfluous arguments ([#1742](https://github.com/sweetalert2/sweetalert2/issues/1742)) ([96d8429](https://github.com/sweetalert2/sweetalert2/commit/96d8429))

## [8.17.4](https://github.com/sweetalert2/sweetalert2/compare/v8.17.3...v8.17.4) (2019-09-17)


### Bug Fixes

* **types:** title and footer can be of HTMLElement and JQuery types ([b00065f](https://github.com/sweetalert2/sweetalert2/commit/b00065f))

## [8.17.3](https://github.com/sweetalert2/sweetalert2/compare/v8.17.2...v8.17.3) (2019-09-16)


### Bug Fixes

* move variables.scss back ([#1739](https://github.com/sweetalert2/sweetalert2/issues/1739)) ([540702a](https://github.com/sweetalert2/sweetalert2/commit/540702a)), closes [#1734](https://github.com/sweetalert2/sweetalert2/issues/1734)

## [8.17.2](https://github.com/sweetalert2/sweetalert2/compare/v8.17.1...v8.17.2) (2019-09-16)


### Bug Fixes

* split SCSS into smaller pieces for easier theming ([#1734](https://github.com/sweetalert2/sweetalert2/issues/1734)) ([c21d615](https://github.com/sweetalert2/sweetalert2/commit/c21d615))

## [8.17.1](https://github.com/sweetalert2/sweetalert2/compare/v8.17.0...v8.17.1) (2019-08-31)


### Bug Fixes

* **types:** first element of SweetAlertArrayOptions is also optional ([b30baf8](https://github.com/sweetalert2/sweetalert2/commit/b30baf8))
* **types:** more precise SweetAlertArrayOptions type and minor syntax improvement ([e0225e7](https://github.com/sweetalert2/sweetalert2/commit/e0225e7))

# [8.17.0](https://github.com/sweetalert2/sweetalert2/compare/v8.16.4...v8.17.0) (2019-08-31)


### Features

* add onRender lifecycle hook ([#1729](https://github.com/sweetalert2/sweetalert2/issues/1729)) ([bdcc35c](https://github.com/sweetalert2/sweetalert2/commit/bdcc35c))

## [8.16.4](https://github.com/sweetalert2/sweetalert2/compare/v8.16.3...v8.16.4) (2019-08-30)


### Bug Fixes

* swap enable/disable deprecation warnings ([#1727](https://github.com/sweetalert2/sweetalert2/issues/1727)) ([d557a1e](https://github.com/sweetalert2/sweetalert2/commit/d557a1e))

## [8.16.3](https://github.com/sweetalert2/sweetalert2/compare/v8.16.2...v8.16.3) (2019-08-22)


### Bug Fixes

* remove invalid selector (fix [#1575](https://github.com/sweetalert2/sweetalert2/issues/1575)) ([9986d6f](https://github.com/sweetalert2/sweetalert2/commit/9986d6f))

## [8.16.2](https://github.com/sweetalert2/sweetalert2/compare/v8.16.1...v8.16.2) (2019-08-18)


### Bug Fixes

* **types:** Swal.close() now takes the value to resolve with, not a callback ([8def219](https://github.com/sweetalert2/sweetalert2/commit/8def219))

## [8.16.1](https://github.com/sweetalert2/sweetalert2/compare/v8.16.0...v8.16.1) (2019-08-17)


### Bug Fixes

* add <summary> to focusable elements ([#1709](https://github.com/sweetalert2/sweetalert2/issues/1709)) ([47a8023](https://github.com/sweetalert2/sweetalert2/commit/47a8023))

# [8.16.0](https://github.com/sweetalert2/sweetalert2/compare/v8.15.3...v8.16.0) (2019-08-16)


### Features

* **sass:** add variables for .swal2-content ([c50185a](https://github.com/sweetalert2/sweetalert2/commit/c50185a))

## [8.15.3](https://github.com/sweetalert2/sweetalert2/compare/v8.15.2...v8.15.3) (2019-08-09)


### Bug Fixes

* expand/shrink popup accordingly to textarea width ([#1702](https://github.com/sweetalert2/sweetalert2/issues/1702)) ([93f59dc](https://github.com/sweetalert2/sweetalert2/commit/93f59dc))

## [8.15.2](https://github.com/sweetalert2/sweetalert2/compare/v8.15.1...v8.15.2) (2019-08-05)


### Bug Fixes

* apply buttons classes even if both of them are hidden ([#1697](https://github.com/sweetalert2/sweetalert2/issues/1697)) ([a90f139](https://github.com/sweetalert2/sweetalert2/commit/a90f139))

## [8.15.1](https://github.com/sweetalert2/sweetalert2/compare/v8.15.0...v8.15.1) (2019-08-03)


### Bug Fixes

* **types:** add missing getPopup() definition ([f4374a7](https://github.com/sweetalert2/sweetalert2/commit/f4374a7))

# [8.15.0](https://github.com/sweetalert2/sweetalert2/compare/v8.14.1...v8.15.0) (2019-08-02)


### Features

* **sass:** add variables for .swal2-actions ([3fc4c0c](https://github.com/sweetalert2/sweetalert2/commit/3fc4c0c))

## [8.14.1](https://github.com/sweetalert2/sweetalert2/compare/v8.14.0...v8.14.1) (2019-08-02)


### Bug Fixes

* **types:** support sweetalert2 modules from dist and src folders ([#1693](https://github.com/sweetalert2/sweetalert2/issues/1693)) ([ca1cbe9](https://github.com/sweetalert2/sweetalert2/commit/ca1cbe9))

# [8.14.0](https://github.com/sweetalert2/sweetalert2/compare/v8.13.6...v8.14.0) (2019-07-18)


### Features

* add closeButtonHtml param ([#1668](https://github.com/sweetalert2/sweetalert2/issues/1668)) ([7f5d662](https://github.com/sweetalert2/sweetalert2/commit/7f5d662))

## [8.13.6](https://github.com/sweetalert2/sweetalert2/compare/v8.13.5...v8.13.6) (2019-07-15)


### Bug Fixes

* get rid of DISPOSE_SWAL_TIMEOUT ([#1655](https://github.com/sweetalert2/sweetalert2/issues/1655)) ([fec6c13](https://github.com/sweetalert2/sweetalert2/commit/fec6c13))

## [8.13.5](https://github.com/sweetalert2/sweetalert2/compare/v8.13.4...v8.13.5) (2019-07-14)


### Bug Fixes

* set .swal2-actions' width to auto, fix [#1662](https://github.com/sweetalert2/sweetalert2/issues/1662) ([5acef36](https://github.com/sweetalert2/sweetalert2/commit/5acef36))

## [8.13.4](https://github.com/sweetalert2/sweetalert2/compare/v8.13.3...v8.13.4) (2019-07-09)


### Bug Fixes

* perform removeBodyClasses() as the very last step ([#1651](https://github.com/sweetalert2/sweetalert2/issues/1651)) ([624ccc9](https://github.com/sweetalert2/sweetalert2/commit/624ccc9))

## [8.13.3](https://github.com/sweetalert2/sweetalert2/compare/v8.13.2...v8.13.3) (2019-07-08)


### Bug Fixes

* Move `globalState` variables delete statements in closing callback ([#1647](https://github.com/sweetalert2/sweetalert2/issues/1647)) ([e5ded53](https://github.com/sweetalert2/sweetalert2/commit/e5ded53))

## [8.13.2](https://github.com/sweetalert2/sweetalert2/compare/v8.13.1...v8.13.2) (2019-07-08)


### Bug Fixes

* change closing sequence to detect a closing swal ([#1645](https://github.com/sweetalert2/sweetalert2/issues/1645)) ([9a8e802](https://github.com/sweetalert2/sweetalert2/commit/9a8e802))

## [8.13.1](https://github.com/sweetalert2/sweetalert2/compare/v8.13.0...v8.13.1) (2019-07-04)


### Bug Fixes

* inputValue as a promise (reject case) ([544c0c1](https://github.com/sweetalert2/sweetalert2/commit/544c0c1))

# [8.13.0](https://github.com/sweetalert2/sweetalert2/compare/v8.12.2...v8.13.0) (2019-06-21)


### Features

* add $swal2-icon-font-family SCSS variable ([#1628](https://github.com/sweetalert2/sweetalert2/issues/1628)) ([3f7aaa8](https://github.com/sweetalert2/sweetalert2/commit/3f7aaa8))

## [8.12.2](https://github.com/sweetalert2/sweetalert2/compare/v8.12.1...v8.12.2) (2019-06-20)


### Bug Fixes

* remove styles for #swal2-content ([#1624](https://github.com/sweetalert2/sweetalert2/issues/1624)) ([7b01573](https://github.com/sweetalert2/sweetalert2/commit/7b01573)), closes [#swal2](https://github.com/sweetalert2/sweetalert2/issues/swal2)

## [8.12.1](https://github.com/sweetalert2/sweetalert2/compare/v8.12.0...v8.12.1) (2019-06-10)


### Bug Fixes

* add z-index to the close button to prevent its overlapping by the content ([#1618](https://github.com/sweetalert2/sweetalert2/issues/1618)) ([ad07176](https://github.com/sweetalert2/sweetalert2/commit/ad07176))

# [8.12.0](https://github.com/sweetalert2/sweetalert2/compare/v8.11.7...v8.12.0) (2019-06-08)


### Features

* **dist:** use this instead of window to support Firefox extensions ([#1615](https://github.com/sweetalert2/sweetalert2/issues/1615)) ([9996bcf](https://github.com/sweetalert2/sweetalert2/commit/9996bcf))

## [8.11.7](https://github.com/sweetalert2/sweetalert2/compare/v8.11.6...v8.11.7) (2019-05-31)


### Bug Fixes

* **iOS:** do not prevent touchmove for inputs ([#1605](https://github.com/sweetalert2/sweetalert2/issues/1605)) ([69d57e3](https://github.com/sweetalert2/sweetalert2/commit/69d57e3))

## [8.11.6](https://github.com/sweetalert2/sweetalert2/compare/v8.11.5...v8.11.6) (2019-05-25)


### Bug Fixes

* run swalCloseEventFinished only for animations on popup ([#1601](https://github.com/sweetalert2/sweetalert2/issues/1601)) ([78920dc](https://github.com/sweetalert2/sweetalert2/commit/78920dc))

## [8.11.5](https://github.com/sweetalert2/sweetalert2/compare/v8.11.4...v8.11.5) (2019-05-23)


### Bug Fixes

* revert 'module' field, add 'browser' field to package.json ([#1599](https://github.com/sweetalert2/sweetalert2/issues/1599)) ([4fe56fb](https://github.com/sweetalert2/sweetalert2/commit/4fe56fb))

## [8.11.4](https://github.com/sweetalert2/sweetalert2/compare/v8.11.3...v8.11.4) (2019-05-22)


### Bug Fixes

* ie11 toast styles ([#1598](https://github.com/sweetalert2/sweetalert2/issues/1598)) ([bb415c1](https://github.com/sweetalert2/sweetalert2/commit/bb415c1))

## [8.11.3](https://github.com/sweetalert2/sweetalert2/compare/v8.11.2...v8.11.3) (2019-05-22)


### Bug Fixes

* **iOS:** disable body scroll when modal is shown ([#1596](https://github.com/sweetalert2/sweetalert2/issues/1596)) ([409be8f](https://github.com/sweetalert2/sweetalert2/commit/409be8f))

## [8.11.2](https://github.com/sweetalert2/sweetalert2/compare/v8.11.1...v8.11.2) (2019-05-22)


### Bug Fixes

* aviod double-executing of swalCloseEventFinished ([3874ba9](https://github.com/sweetalert2/sweetalert2/commit/3874ba9))

## [8.11.1](https://github.com/sweetalert2/sweetalert2/compare/v8.11.0...v8.11.1) (2019-05-16)


### Bug Fixes

* **sass:** Add !default to swal2-actions-justify-content ([#1593](https://github.com/sweetalert2/sweetalert2/issues/1593)) ([5062187](https://github.com/sweetalert2/sweetalert2/commit/5062187))

# [8.11.0](https://github.com/sweetalert2/sweetalert2/compare/v8.10.7...v8.11.0) (2019-05-16)


### Bug Fixes

* do not access innerParams in close() if there's no popup ([86e16f9](https://github.com/sweetalert2/sweetalert2/commit/86e16f9))


### Features

* **sass:** add $swal2-actions-justify-content variable to control buttons justification ([#1592](https://github.com/sweetalert2/sweetalert2/issues/1592)) ([c0fcab8](https://github.com/sweetalert2/sweetalert2/commit/c0fcab8))

## [8.10.7](https://github.com/sweetalert2/sweetalert2/compare/v8.10.6...v8.10.7) (2019-05-11)


### Bug Fixes

* pass isToast to removePopupAndResetState() ([#1585](https://github.com/sweetalert2/sweetalert2/issues/1585)) ([53f1047](https://github.com/sweetalert2/sweetalert2/commit/53f1047))

## [8.10.6](https://github.com/sweetalert2/sweetalert2/compare/v8.10.5...v8.10.6) (2019-05-10)


### Bug Fixes

* **sass:** add $swal2-close-button-hover-background ([c209d1b](https://github.com/sweetalert2/sweetalert2/commit/c209d1b))
* **styling:** revert opacity on toast hide animation ([1bb5a56](https://github.com/sweetalert2/sweetalert2/commit/1bb5a56))

## [8.10.5](https://github.com/sweetalert2/sweetalert2/compare/v8.10.4...v8.10.5) (2019-05-10)


### Bug Fixes

* remove opacity from toast show/hide animations ([#1584](https://github.com/sweetalert2/sweetalert2/issues/1584)) ([469bcc5](https://github.com/sweetalert2/sweetalert2/commit/469bcc5))

## [8.10.4](https://github.com/sweetalert2/sweetalert2/compare/v8.10.3...v8.10.4) (2019-05-09)


### Bug Fixes

* call Swal.fire() inside onClose() ([#1582](https://github.com/sweetalert2/sweetalert2/issues/1582)) ([9a02500](https://github.com/sweetalert2/sweetalert2/commit/9a02500))

## [8.10.3](https://github.com/sweetalert2/sweetalert2/compare/v8.10.2...v8.10.3) (2019-05-09)


### Bug Fixes

* improve the awareness of users to support awesomeness ([982a612](https://github.com/sweetalert2/sweetalert2/commit/982a612))

## [8.10.2](https://github.com/sweetalert2/sweetalert2/compare/v8.10.1...v8.10.2) (2019-05-07)


### Bug Fixes

* double-click on backdrop should close popup once ([#1579](https://github.com/sweetalert2/sweetalert2/issues/1579)) ([78d2d2a](https://github.com/sweetalert2/sweetalert2/commit/78d2d2a))
* unset props after closing a popup so GC will dispose them ([#1570](https://github.com/sweetalert2/sweetalert2/issues/1570)) ([81c0a0d](https://github.com/sweetalert2/sweetalert2/commit/81c0a0d))

## [8.10.1](https://github.com/sweetalert2/sweetalert2/compare/v8.10.0...v8.10.1) (2019-05-06)


### Bug Fixes

* improve checking when popup is animated ([#1576](https://github.com/sweetalert2/sweetalert2/issues/1576)) ([9b82c5a](https://github.com/sweetalert2/sweetalert2/commit/9b82c5a))

# [8.10.0](https://github.com/sweetalert2/sweetalert2/compare/v8.9.0...v8.10.0) (2019-05-03)


### Features

* **sass:** add variables for toast, input and backdrop ([#1571](https://github.com/sweetalert2/sweetalert2/issues/1571)) ([feab788](https://github.com/sweetalert2/sweetalert2/commit/feab788))

# [8.9.0](https://github.com/sweetalert2/sweetalert2/compare/v8.8.7...v8.9.0) (2019-04-28)


### Features

* **sass:** add $swal2-input-color ([#1563](https://github.com/sweetalert2/sweetalert2/issues/1563)) ([cbe02de](https://github.com/sweetalert2/sweetalert2/commit/cbe02de))

## [8.8.7](https://github.com/sweetalert2/sweetalert2/compare/v8.8.6...v8.8.7) (2019-04-21)


### Bug Fixes

* revert "chore(tools): git hooks for running linters before commit ([#1537](https://github.com/sweetalert2/sweetalert2/issues/1537))" ([#1559](https://github.com/sweetalert2/sweetalert2/issues/1559)) ([d22b234](https://github.com/sweetalert2/sweetalert2/commit/d22b234))

## [8.8.6](https://github.com/sweetalert2/sweetalert2/compare/v8.8.5...v8.8.6) (2019-04-21)


### Bug Fixes

* force extensions for import statements ([fa94cec](https://github.com/sweetalert2/sweetalert2/commit/fa94cec))

## [8.8.5](https://github.com/sweetalert2/sweetalert2/compare/v8.8.4...v8.8.5) (2019-04-13)


### Bug Fixes

* do not repove style attribute from inputs ([#1545](https://github.com/sweetalert2/sweetalert2/issues/1545)) ([cf44531](https://github.com/sweetalert2/sweetalert2/commit/cf44531))

## [8.8.4](https://github.com/sweetalert2/sweetalert2/compare/v8.8.3...v8.8.4) (2019-04-13)


### Bug Fixes

* do not rerender input on update ([#1543](https://github.com/sweetalert2/sweetalert2/issues/1543)) ([2649c34](https://github.com/sweetalert2/sweetalert2/commit/2649c34))

## [8.8.3](https://github.com/sweetalert2/sweetalert2/compare/v8.8.2...v8.8.3) (2019-04-10)


### Bug Fixes

* **d.ts:** add missing HTMLElement to target param ([2ea9d80](https://github.com/sweetalert2/sweetalert2/commit/2ea9d80))

## [8.8.2](https://github.com/sweetalert2/sweetalert2/compare/v8.8.1...v8.8.2) (2019-04-10)


### Bug Fixes

* remove unnecessary nesting in styles ([#1526](https://github.com/sweetalert2/sweetalert2/issues/1526)) ([848cf9f](https://github.com/sweetalert2/sweetalert2/commit/848cf9f))

## [8.8.1](https://github.com/sweetalert2/sweetalert2/compare/v8.8.0...v8.8.1) (2019-04-02)


### Bug Fixes

* do not re-render icon if  isn't provided or the same as before ([#1518](https://github.com/sweetalert2/sweetalert2/issues/1518)) ([f7613af](https://github.com/sweetalert2/sweetalert2/commit/f7613af))

# [8.8.0](https://github.com/sweetalert2/sweetalert2/compare/v8.7.1...v8.8.0) (2019-03-31)


### Features

* allow image size to be set in any CSS units ([#1510](https://github.com/sweetalert2/sweetalert2/issues/1510)) ([9d74299](https://github.com/sweetalert2/sweetalert2/commit/9d74299))

## [8.7.1](https://github.com/sweetalert2/sweetalert2/compare/v8.7.0...v8.7.1) (2019-03-30)


### Bug Fixes

* update internal params in Swal.update() ([#1505](https://github.com/sweetalert2/sweetalert2/issues/1505)) ([e81d840](https://github.com/sweetalert2/sweetalert2/commit/e81d840))

# [8.7.0](https://github.com/sweetalert2/sweetalert2/compare/v8.6.0...v8.7.0) (2019-03-26)


### Features

* make customClass updatable ([#1467](https://github.com/sweetalert2/sweetalert2/issues/1467)) ([c144810](https://github.com/sweetalert2/sweetalert2/commit/c144810))

# [8.6.0](https://github.com/sweetalert2/sweetalert2/compare/v8.5.0...v8.6.0) (2019-03-24)


### Features

* **sass-variables:** add $swal2-container-padding ([#1463](https://github.com/sweetalert2/sweetalert2/issues/1463)) ([d448794](https://github.com/sweetalert2/sweetalert2/commit/d448794))

# [8.5.0](https://github.com/sweetalert2/sweetalert2/compare/v8.4.0...v8.5.0) (2019-03-15)


### Features

* **styles:** add .swal2-arabic-question-mark ([#1448](https://github.com/sweetalert2/sweetalert2/issues/1448)) ([e57ce7f](https://github.com/sweetalert2/sweetalert2/commit/e57ce7f))

# [8.4.0](https://github.com/sweetalert2/sweetalert2/compare/v8.3.0...v8.4.0) (2019-03-15)


### Features

* add customClass.icon, simplify icons markup ([ba4a485](https://github.com/sweetalert2/sweetalert2/commit/ba4a485))
* add Swal.getIcon() ([acc42a0](https://github.com/sweetalert2/sweetalert2/commit/acc42a0))

# [8.3.0](https://github.com/sweetalert2/sweetalert2/compare/v8.2.6...v8.3.0) (2019-03-11)


### Bug Fixes

* remove excessive isVisible check for buttons, support Jest testing enviroment ([#1439](https://github.com/sweetalert2/sweetalert2/issues/1439)) ([42ef213](https://github.com/sweetalert2/sweetalert2/commit/42ef213))


### Features

* **api:** allow adding custom classes to header, content, footer, etc. ([#1441](https://github.com/sweetalert2/sweetalert2/issues/1441)) ([4381bae](https://github.com/sweetalert2/sweetalert2/commit/4381bae))

## [8.2.6](https://github.com/sweetalert2/sweetalert2/compare/v8.2.5...v8.2.6) (2019-02-26)


### Bug Fixes

* inactive step background ([#1428](https://github.com/sweetalert2/sweetalert2/issues/1428)) ([2f7701c](https://github.com/sweetalert2/sweetalert2/commit/2f7701c))

## [8.2.5](https://github.com/sweetalert2/sweetalert2/compare/v8.2.4...v8.2.5) (2019-02-26)


### Bug Fixes

* make close button friendly for non-UTF encodings × -> &times; ([#1431](https://github.com/sweetalert2/sweetalert2/issues/1431)) ([b2006c3](https://github.com/sweetalert2/sweetalert2/commit/b2006c3))

## [8.2.4](https://github.com/sweetalert2/sweetalert2/compare/v8.2.3...v8.2.4) (2019-02-23)


### Bug Fixes

* padding 0 ([#1424](https://github.com/sweetalert2/sweetalert2/issues/1424)) ([f1a2259](https://github.com/sweetalert2/sweetalert2/commit/f1a2259))

## [8.2.3](https://github.com/sweetalert2/sweetalert2/compare/v8.2.2...v8.2.3) (2019-02-21)


### Bug Fixes

* Swal.isVisible() ([#1423](https://github.com/sweetalert2/sweetalert2/issues/1423)) ([97b6bd4](https://github.com/sweetalert2/sweetalert2/commit/97b6bd4))

## [8.2.2](https://github.com/sweetalert2/sweetalert2/compare/v8.2.1...v8.2.2) (2019-02-20)


### Bug Fixes

* crash if swal2 action buttons classes are applied to elements in html prop ([#1420](https://github.com/sweetalert2/sweetalert2/issues/1420)) ([a21ef6b](https://github.com/sweetalert2/sweetalert2/commit/a21ef6b))

## [8.2.1](https://github.com/sweetalert2/sweetalert2/compare/v8.2.0...v8.2.1) (2019-02-18)


### Bug Fixes

* model cut of by bottom positioning ([#1417](https://github.com/sweetalert2/sweetalert2/issues/1417)) ([8b0e5dd](https://github.com/sweetalert2/sweetalert2/commit/8b0e5dd))

# [8.2.0](https://github.com/sweetalert2/sweetalert2/compare/v8.1.0...v8.2.0) (2019-02-17)


### Features

* **api:** add `scrollbarPadding` param ([#1414](https://github.com/sweetalert2/sweetalert2/issues/1414)) ([d095937](https://github.com/sweetalert2/sweetalert2/commit/d095937))

# [8.1.0](https://github.com/sweetalert2/sweetalert2/compare/v8.0.7...v8.1.0) (2019-02-17)


### Features

* add new SCSS variables for input and progress steps ([#1411](https://github.com/sweetalert2/sweetalert2/issues/1411)) ([5be77b6](https://github.com/sweetalert2/sweetalert2/commit/5be77b6))

## [8.0.7](https://github.com/sweetalert2/sweetalert2/compare/v8.0.6...v8.0.7) (2019-02-12)


### Bug Fixes

* restore correct padding when scrollbar is present ([#1410](https://github.com/sweetalert2/sweetalert2/issues/1410)) ([f73f1d7](https://github.com/sweetalert2/sweetalert2/commit/f73f1d7))

## [8.0.6](https://github.com/sweetalert2/sweetalert2/compare/v8.0.5...v8.0.6) (2019-02-05)


### Bug Fixes

* **api:** falsy values in preConfirm ([#1403](https://github.com/sweetalert2/sweetalert2/issues/1403)) ([f6e1a30](https://github.com/sweetalert2/sweetalert2/commit/f6e1a30))

## [8.0.5](https://github.com/sweetalert2/sweetalert2/compare/v8.0.4...v8.0.5) (2019-02-02)


### Bug Fixes

* **build-dist:** git add src/SweetAlert.js, connected to [#1401](https://github.com/sweetalert2/sweetalert2/issues/1401) ([d024119](https://github.com/sweetalert2/sweetalert2/commit/d024119))

## [8.0.4](https://github.com/sweetalert2/sweetalert2/compare/v8.0.3...v8.0.4) (2019-02-02)


### Bug Fixes

* add Swal.version to src/SweetAlert.js ([#1401](https://github.com/sweetalert2/sweetalert2/issues/1401)) ([d4c19a3](https://github.com/sweetalert2/sweetalert2/commit/d4c19a3))

## [8.0.3](https://github.com/sweetalert2/sweetalert2/compare/v8.0.2...v8.0.3) (2019-01-29)


### Bug Fixes

* **api:** showLoading() should open a new popup ([#1394](https://github.com/sweetalert2/sweetalert2/issues/1394)) ([38823ff](https://github.com/sweetalert2/sweetalert2/commit/38823ff))

## [8.0.2](https://github.com/sweetalert2/sweetalert2/compare/v8.0.1...v8.0.2) (2019-01-28)


### Bug Fixes

* **package.json:** remove the 'module' field ([#1392](https://github.com/sweetalert2/sweetalert2/issues/1392)) ([b87b42f](https://github.com/sweetalert2/sweetalert2/commit/b87b42f))

## [8.0.1](https://github.com/sweetalert2/sweetalert2/compare/v8.0.0...v8.0.1) (2019-01-19)


### Bug Fixes

* use .js in imports to support ES modules ([0e3e89e](https://github.com/sweetalert2/sweetalert2/commit/0e3e89e))

# [8.0.0](https://github.com/sweetalert2/sweetalert2/compare/v7.33.1...v8.0.0) (2019-01-19)

Detailed summury on the [release page](https://github.com/sweetalert2/sweetalert2/releases/tag/v8.0.0).

* BREAKING CHANGE: Change the main call method: swal() -> Swal.fire() (#1438)
* BREAKING CHANGE: remove getButtonsWrapper() ([c93b5e3](https://github.com/sweetalert2/sweetalert2/commit/c93b5e3))
* BREAKING CHANGE: close() as instance method (#1379) ([2519c17](https://github.com/sweetalert2/sweetalert2/commit/2519c17)), closes [#1379](https://github.com/sweetalert2/sweetalert2/issues/1379)
* BREAKING CHANGE: replace deprecated `jsnext:main` with `module` in package.json (#1378) ([1785905](https://github.com/sweetalert2/sweetalert2/commit/1785905)), closes [#1378](https://github.com/sweetalert2/sweetalert2/issues/1378)
* BREAKING CHANGE: drop Bower support (#1377) ([cb4ef28](https://github.com/sweetalert2/sweetalert2/commit/cb4ef28)), closes [#1377](https://github.com/sweetalert2/sweetalert2/issues/1377)
* BREAKING CHANGE: remove withNoNewKeyword enhancer (#1372) ([f581352](https://github.com/sweetalert2/sweetalert2/commit/f581352)), closes [#1372](https://github.com/sweetalert2/sweetalert2/issues/1372)
* BREAKING CHANGE: remove swal.noop() ([40d6fbb](https://github.com/sweetalert2/sweetalert2/commit/40d6fbb))
* BREAKING CHANGE: rename $swal2-validationerror -> $swal2-validation-message (#1370) ([9d1b13b](https://github.com/sweetalert2/sweetalert2/commit/9d1b13b)), closes [#1370](https://github.com/sweetalert2/sweetalert2/issues/1370)
* BREAKING CHANGE: inputValidator and preConfirm should always resolve (#1383) ([fc70cf9](https://github.com/sweetalert2/sweetalert2/commit/fc70cf9)), closes [#1383](https://github.com/sweetalert2/sweetalert2/issues/1383)
* BREAKING CHANGE: remove setDefault and resetDefaults (#1365) ([97c1d7c](https://github.com/sweetalert2/sweetalert2/commit/97c1d7c)), closes [#1365](https://github.com/sweetalert2/sweetalert2/issues/1365)
* BREAKING CHANGE: remove extraParams (#1363) ([5125491](https://github.com/sweetalert2/sweetalert2/commit/5125491)), closes [#1363](https://github.com/sweetalert2/sweetalert2/issues/1363)
* BREAKING CHANGE: remove showValidationError and resetValidationError (#1367) ([50a1eff](https://github.com/sweetalert2/sweetalert2/commit/50a1eff)), closes [#1367](https://github.com/sweetalert2/sweetalert2/issues/1367)
* BREAKING CHANGE: remove useRejections and expectRejections (#1362) ([f050caf](https://github.com/sweetalert2/sweetalert2/commit/f050caf)), closes [#1362](https://github.com/sweetalert2/sweetalert2/issues/1362)
* BREAKING CHANGE: dismissReason: overlay -> backdrop (#1360) ([d05bf33](https://github.com/sweetalert2/sweetalert2/commit/d05bf33)), closes [#1360](https://github.com/sweetalert2/sweetalert2/issues/1360)
* BREAKING CHANGE: drop Android 4.4 support (#1359) ([c0eddf3](https://github.com/sweetalert2/sweetalert2/commit/c0eddf3)), closes [#1359](https://github.com/sweetalert2/sweetalert2/issues/1359)


### Features

* **api:** add update() method ([#1186](https://github.com/sweetalert2/sweetalert2/issues/1186)) ([348e8b7](https://github.com/sweetalert2/sweetalert2/commit/348e8b7))


### BREAKING CHANGES

* swal() -> Swal.fire() (#1438)
* close() as instance method (#1379)
* drop Android 4.4 support (#1359)
* replace deprecated `jsnext:main` with `module` in package.json (#1378)
* drop Bower support (#1377)
* remove withNoNewKeyword enhancer (#1372)
* remove swal.noop()
* rename $swal2-validationerror -> $swal2-validation-message (#1370)
* inputValidator and preConfirm should always resolve (#1383)
* remove setDefault and resetDefaults (#1365)
* remove extraParams (#1363)
* remove showValidationError and resetValidationError (#1367)
* remove useRejections and expectRejections (#1362)
* dismissReason: overlay -> backdrop (#1360)
* remove getButtonsWrapper()

## [7.33.1](https://github.com/sweetalert2/sweetalert2/compare/v7.33.0...v7.33.1) (2018-12-22)


### Bug Fixes

* **d.ts:** add customContainerClass definition ([#1351](https://github.com/sweetalert2/sweetalert2/issues/1351)) ([c5f11e7](https://github.com/sweetalert2/sweetalert2/commit/c5f11e7))

# [7.33.0](https://github.com/sweetalert2/sweetalert2/compare/v7.32.4...v7.33.0) (2018-12-22)


### Features

* **API:** add customContainerClass for specifying custom container class ([#1347](https://github.com/sweetalert2/sweetalert2/issues/1347)) ([c5ef1aa](https://github.com/sweetalert2/sweetalert2/commit/c5ef1aa))

## [7.32.4](https://github.com/sweetalert2/sweetalert2/compare/v7.32.3...v7.32.4) (2018-12-15)


### Bug Fixes

* remove excessive args check ([#1344](https://github.com/sweetalert2/sweetalert2/issues/1344)) ([d302584](https://github.com/sweetalert2/sweetalert2/commit/d302584))
* trigger release ([f70362c](https://github.com/sweetalert2/sweetalert2/commit/f70362c))

## [7.32.3](https://github.com/sweetalert2/sweetalert2/compare/v7.32.2...v7.32.3) (2018-12-15)


### Bug Fixes

* Remove excessive args check ([#1344](https://github.com/sweetalert2/sweetalert2/issues/1344))

## [7.32.2](https://github.com/sweetalert2/sweetalert2/compare/v7.32.1...v7.32.2) (2018-12-09)


### Bug Fixes

* do not throw warnings when inputValue is a promise ([#1333](https://github.com/sweetalert2/sweetalert2/issues/1333)) ([3607b72](https://github.com/sweetalert2/sweetalert2/commit/3607b72))

## [7.32.1](https://github.com/sweetalert2/sweetalert2/compare/v7.32.0...v7.32.1) (2018-12-09)


### Bug Fixes

* **ie11:** do not fail on <svg>.contains() ([#1331](https://github.com/sweetalert2/sweetalert2/issues/1331)) ([f7cb2c2](https://github.com/sweetalert2/sweetalert2/commit/f7cb2c2))

# [7.32.0](https://github.com/sweetalert2/sweetalert2/compare/v7.31.1...v7.32.0) (2018-12-08)


### Features

* **api:** add .isTimerRunning() ([#1330](https://github.com/sweetalert2/sweetalert2/issues/1330)) ([0624e7a](https://github.com/sweetalert2/sweetalert2/commit/0624e7a))

## [7.31.1](https://github.com/sweetalert2/sweetalert2/compare/v7.31.0...v7.31.1) (2018-12-07)


### Bug Fixes

* check this.running in timer methods ([#1327](https://github.com/sweetalert2/sweetalert2/issues/1327)) ([418b8d3](https://github.com/sweetalert2/sweetalert2/commit/418b8d3))
* support HTMLElement for setting title/html/footer ([#1328](https://github.com/sweetalert2/sweetalert2/issues/1328)) ([6f35e48](https://github.com/sweetalert2/sweetalert2/commit/6f35e48))

# [7.31.0](https://github.com/sweetalert2/sweetalert2/compare/v7.30.0...v7.31.0) (2018-12-06)


### Features

* **api:** add .resumeTimer(), .toggleTimer(), .increaseTimer() ([#1325](https://github.com/sweetalert2/sweetalert2/issues/1325)) ([77649ee](https://github.com/sweetalert2/sweetalert2/commit/77649ee))

# [7.30.0](https://github.com/sweetalert2/sweetalert2/compare/v7.29.2...v7.30.0) (2018-12-05)


### Features

* **api:** add .stopTimer() ([#1322](https://github.com/sweetalert2/sweetalert2/issues/1322)) ([654caf2](https://github.com/sweetalert2/sweetalert2/commit/654caf2))

## [7.29.2](https://github.com/sweetalert2/sweetalert2/compare/v7.29.1...v7.29.2) (2018-11-26)


### Bug Fixes

* **validators:** support long top level domain names in URL validator ([#1307](https://github.com/sweetalert2/sweetalert2/issues/1307)) ([3263217](https://github.com/sweetalert2/sweetalert2/commit/3263217))

## [7.29.1](https://github.com/sweetalert2/sweetalert2/compare/v7.29.0...v7.29.1) (2018-11-18)


### Bug Fixes

* avoid Edge from crashing ([#1299](https://github.com/sweetalert2/sweetalert2/issues/1299)) ([69965e0](https://github.com/sweetalert2/sweetalert2/commit/69965e0))

# [7.29.0](https://github.com/sweetalert2/sweetalert2/compare/v7.28.13...v7.29.0) (2018-11-08)


### Features

* **input:** add .checkValidity() support ([#1284](https://github.com/sweetalert2/sweetalert2/issues/1284)) ([361d2bd](https://github.com/sweetalert2/sweetalert2/commit/361d2bd))

## [7.28.13](https://github.com/sweetalert2/sweetalert2/compare/v7.28.12...v7.28.13) (2018-11-08)


### Bug Fixes

* allow inputAttributes.placeholder ([#1279](https://github.com/sweetalert2/sweetalert2/issues/1279)) ([7ec7291](https://github.com/sweetalert2/sweetalert2/commit/7ec7291))

## [7.28.12](https://github.com/sweetalert2/sweetalert2/compare/v7.28.11...v7.28.12) (2018-11-06)


### Bug Fixes

* **direction:** Support for CSS direction property ([#1275](https://github.com/sweetalert2/sweetalert2/issues/1275)) ([a12fefb](https://github.com/sweetalert2/sweetalert2/commit/a12fefb)), closes [#1262](https://github.com/sweetalert2/sweetalert2/issues/1262)

## [7.28.11](https://github.com/sweetalert2/sweetalert2/compare/v7.28.10...v7.28.11) (2018-10-29)


### Bug Fixes

* **build:** use `.min.css` for `.all.js` to prevent the string concatenation ([#1268](https://github.com/sweetalert2/sweetalert2/issues/1268)) ([f18b4bc](https://github.com/sweetalert2/sweetalert2/commit/f18b4bc))

## [7.28.10](https://github.com/sweetalert2/sweetalert2/compare/v7.28.9...v7.28.10) (2018-10-25)


### Bug Fixes

* **sarafi:** add preventDefault() in esc key handling ([#1264](https://github.com/sweetalert2/sweetalert2/issues/1264)) ([8a5c40f](https://github.com/sweetalert2/sweetalert2/commit/8a5c40f))

## [7.28.9](https://github.com/sweetalert2/sweetalert2/compare/v7.28.8...v7.28.9) (2018-10-24)


### Bug Fixes

* **typings:** validationMesage typo ([3e9dbd5](https://github.com/sweetalert2/sweetalert2/commit/3e9dbd5))

## [7.28.8](https://github.com/sweetalert2/sweetalert2/compare/v7.28.7...v7.28.8) (2018-10-21)


### Bug Fixes

* add resize handlers for IE11 vertical alignment fix ([ba1d4cf](https://github.com/sweetalert2/sweetalert2/commit/ba1d4cf))

## [7.28.7](https://github.com/sweetalert2/sweetalert2/compare/v7.28.6...v7.28.7) (2018-10-18)


### Bug Fixes

* **animation:** detect animation before initialization ([#1255](https://github.com/sweetalert2/sweetalert2/issues/1255)) ([7e9cf38](https://github.com/sweetalert2/sweetalert2/commit/7e9cf38))

## [7.28.6](https://github.com/sweetalert2/sweetalert2/compare/v7.28.5...v7.28.6) (2018-10-18)


### Bug Fixes

* **styles:** body 'overflow-y: hidden' -> 'overflow: hidden' ([#1254](https://github.com/sweetalert2/sweetalert2/issues/1254)) ([1b3d505](https://github.com/sweetalert2/sweetalert2/commit/1b3d505))

## [7.28.5](https://github.com/sweetalert2/sweetalert2/compare/v7.28.4...v7.28.5) (2018-10-12)


### Bug Fixes

* scroll container to the top on open ([#1248](https://github.com/sweetalert2/sweetalert2/issues/1248)) ([369922f](https://github.com/sweetalert2/sweetalert2/commit/369922f))

## [7.28.4](https://github.com/sweetalert2/sweetalert2/compare/v7.28.3...v7.28.4) (2018-09-28)


### Bug Fixes

* **release:** fix version in dist files ([#1235](https://github.com/sweetalert2/sweetalert2/issues/1235)) ([14eea6f](https://github.com/sweetalert2/sweetalert2/commit/14eea6f))

## [7.28.3](https://github.com/sweetalert2/sweetalert2/compare/v7.28.2...v7.28.3) (2018-09-28)


### Bug Fixes

* **api:** call onAfterClose after previousActiveElement is focused ([#1233](https://github.com/sweetalert2/sweetalert2/issues/1233)) ([68c83ed](https://github.com/sweetalert2/sweetalert2/commit/68c83ed))

## [7.28.2](https://github.com/sweetalert2/sweetalert2/compare/v7.28.1...v7.28.2) (2018-09-24)


### Bug Fixes

* **styles:** revert breaking changes in SASS variables ([#1229](https://github.com/sweetalert2/sweetalert2/issues/1229)) ([7d9f9d1](https://github.com/sweetalert2/sweetalert2/commit/7d9f9d1))

## [7.28.1](https://github.com/sweetalert2/sweetalert2/compare/v7.28.0...v7.28.1) (2018-09-23)


### Bug Fixes

* **inputValue:** warn about invalid inputValue ([#1228](https://github.com/sweetalert2/sweetalert2/issues/1228)) ([8adebd0](https://github.com/sweetalert2/sweetalert2/commit/8adebd0))

# [7.28.0](https://github.com/sweetalert2/sweetalert2/compare/v7.27.0...v7.28.0) (2018-09-23)


### Features

* **getters:** expose .getValidationMessage() ([3780165](https://github.com/sweetalert2/sweetalert2/commit/3780165))
* **params:** add validationMessage ([73e0413](https://github.com/sweetalert2/sweetalert2/commit/73e0413))
* **params:** deprecate extraParams ([1224200](https://github.com/sweetalert2/sweetalert2/commit/1224200))

# [7.27.0](https://github.com/sweetalert2/sweetalert2/compare/v7.26.29...v7.27.0) (2018-09-22)


### Features

* **styles:** add [@media](https://github.com/media) print styles ([#1223](https://github.com/sweetalert2/sweetalert2/issues/1223)) ([1432e84](https://github.com/sweetalert2/sweetalert2/commit/1432e84))

## [7.26.29](https://github.com/sweetalert2/sweetalert2/compare/v7.26.28...v7.26.29) (2018-09-16)


### Bug Fixes

* **styles:** wrap buttons (fix [#1201](https://github.com/sweetalert2/sweetalert2/issues/1201)) ([f4364e7](https://github.com/sweetalert2/sweetalert2/commit/f4364e7))

## [7.26.28](https://github.com/sweetalert2/sweetalert2/compare/v7.26.27...v7.26.28) (2018-09-07)


### Bug Fixes

* **release:** purge jsdelivr before switching to master ([#1215](https://github.com/sweetalert2/sweetalert2/issues/1215)) ([4b5c55d](https://github.com/sweetalert2/sweetalert2/commit/4b5c55d))

## [7.26.27](https://github.com/sweetalert2/sweetalert2/compare/v7.26.26...v7.26.27) (2018-09-07)


### Bug Fixes

* **release:** purge jsdelivr cache after releasing a new version ([#1214](https://github.com/sweetalert2/sweetalert2/issues/1214)) ([6229c1f](https://github.com/sweetalert2/sweetalert2/commit/6229c1f))

## [7.26.26](https://github.com/sweetalert2/sweetalert2/compare/v7.26.25...v7.26.26) (2018-09-06)


### Bug Fixes

* **release:** remove --unshallow from fetch ([8f18115](https://github.com/sweetalert2/sweetalert2/commit/8f18115))

## [7.26.25](https://github.com/sweetalert2/sweetalert2/compare/v7.26.24...v7.26.25) (2018-09-06)


### Bug Fixes

* **release:** fix cherry-picking the latest commit to master ([d2da2e1](https://github.com/sweetalert2/sweetalert2/commit/d2da2e1))

## [7.26.24](https://github.com/sweetalert2/sweetalert2/compare/v7.26.23...v7.26.24) (2018-09-06)


### Bug Fixes

* clear changelog and trigger new release ([b652257](https://github.com/sweetalert2/sweetalert2/commit/b652257))
