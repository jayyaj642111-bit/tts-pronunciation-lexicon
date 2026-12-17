# TTS pronunciation lexicon for tech terms

Text-to-speech engines say **nginx** as "en-jinks", spell out **kubectl** letter by letter and read **SQLite** as "squeel-ite". This repository is a ready-made fix: the developer words voice engines get wrong, each with the reading its project uses, as a [W3C PLS lexicon](https://www.w3.org/TR/pronunciation-lexicon/) you can load into ElevenLabs, Azure Speech or Amazon Polly, plus JSON and CSV for your own pipeline.

Every entry has a page with audio of the right reading next to the wrong one, the IPA, why engines miss it and a source (usually the project's own docs): <https://voicesmiths.com/pronounce/developers>

| File | What it is |
| --- | --- |
| [`tech-terms.pls`](tech-terms.pls) | PLS 1.0 lexicon (`alias` rules, `en-US`). Terms whose plain spelling already reads right are left out. |
| [`tech-terms.json`](tech-terms.json) | Every term: IPA, "say it like", TTS alias, common mistakes, why, page and audio URLs. |
| [`tech-terms.csv`](tech-terms.csv) | The same as a spreadsheet. |

## Use it

The lexicon uses `alias` rules: each term is replaced by a plain-word respelling (`kubectl` → `cube cuttle`). Aliases need no phoneme support, so they also work where an engine or model ignores IPA.

### ElevenLabs

Upload the file once, then pass the dictionary with each request ([API reference](https://elevenlabs.io/docs/api-reference/pronunciation-dictionaries/create-from-file)). See [`examples/elevenlabs.sh`](examples/elevenlabs.sh).

```bash
curl -s https://api.elevenlabs.io/v1/pronunciation-dictionaries/add-from-file \
  -H "xi-api-key: $ELEVENLABS_API_KEY" \
  -F name=tech-terms -F file=@tech-terms.pls
# → {"id": "...", "version_id": "...", ...}
# then in text-to-speech requests:
#   "pronunciation_dictionary_locators": [{"pronunciation_dictionary_id": "<id>", "version_id": "<version_id>"}]
```

In ElevenLabs Studio you can also upload `tech-terms.pls` as a pronunciation dictionary in the project settings.

### Azure Speech

Reference the raw file from SSML ([docs](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/speech-synthesis-markup-pronunciation#custom-lexicon)). Azure caches a lexicon by URL for up to 15 minutes and matches graphemes case-sensitively. See [`examples/azure.ssml.xml`](examples/azure.ssml.xml).

```xml
<lexicon uri="https://raw.githubusercontent.com/jayyaj642111-bit/tts-pronunciation-lexicon/main/tech-terms.pls"/>
```

### Amazon Polly

Store it as a lexicon, then name it in `SynthesizeSpeech` ([docs](https://docs.aws.amazon.com/polly/latest/dg/managing-lexicons.html)). Polly allows up to 40,000 characters per lexicon; this one is well under. See [`examples/polly.sh`](examples/polly.sh).

```bash
aws polly put-lexicon --name techterms --content file://tech-terms.pls
aws polly synthesize-speech --lexicon-names techterms --voice-id Joanna \
  --output-format mp3 --text "Restart nginx with kubectl." out.mp3
```

### Your own pipeline

Read `tech-terms.json` and swap `term` for `ttsAlias` before sending text to any engine, or show `sayLike` and `ipa` to people.

## Terms

<!-- terms:start -->
124 terms. Click a term to hear it said right, next to the mistake TTS engines make.

| Term | Say it like | IPA | TTS alias |
| --- | --- | --- | --- |
| [AJAX](https://voicesmiths.com/pronounce/ajax) | AY-jacks | /ˈeɪdʒæks/ | `ay jacks` |
| [Angular](https://voicesmiths.com/pronounce/angular) | ANG-gyuh-ler | /ˈæŋ.ɡjə.lə/ | `ang gyoo ler` |
| [API](https://voicesmiths.com/pronounce/api) | A-P-I | /ˌeɪ piː ˈaɪ/ | `ay pee eye` |
| [Arduino](https://voicesmiths.com/pronounce/arduino) | ar-DWEE-noh | /ɑːrˈdwiːnoʊ/ | `ar dwee noh` |
| [ASCII](https://voicesmiths.com/pronounce/ascii) | ASS-kee | /ˈæski/ | `ass kee` |
| [awk](https://voicesmiths.com/pronounce/awk) | AWK | /ɔːk/ | `auk` |
| [Azure](https://voicesmiths.com/pronounce/azure) | AZH-ur | /ˈæʒər/ | `azh ur` |
| [Babel](https://voicesmiths.com/pronounce/babel) | BAY-bul | /ˈbeɪbəl/ | `bay bul` |
| [Bash](https://voicesmiths.com/pronounce/bash) | bash | /bæʃ/ | `bash` |
| [Blender](https://voicesmiths.com/pronounce/blender) | BLEN-der | /ˈblendə/ | `blender` |
| [Bun](https://voicesmiths.com/pronounce/bun) | BUN | /bʌn/ | `bun` |
| [cache](https://voicesmiths.com/pronounce/cache) | cash | /kæʃ/ | `cash` |
| [Caddy](https://voicesmiths.com/pronounce/caddy) | CAD-ee | /ˈkædi/ | `cad ee` |
| [Ceph](https://voicesmiths.com/pronounce/ceph) | SEF | /ˈsɛf/ | `seff` |
| [char](https://voicesmiths.com/pronounce/char) | CHAR | /tʃɑː/ | `char` |
| [Chromium](https://voicesmiths.com/pronounce/chromium) | KROH-mee-um | /ˈkrəʊmiəm/ | `kroh mee um` |
| [CI/CD](https://voicesmiths.com/pronounce/cicd) | C-I-C-D | /ˌsiː aɪ siː ˈdiː/ | `see eye see dee` |
| [Clojure](https://voicesmiths.com/pronounce/clojure) | KLOH-zher | /ˈkloʊʒər/ | `kloh zher` |
| [cron](https://voicesmiths.com/pronounce/cron) | cron | /krɒn/ | `krahn` |
| [CUDA](https://voicesmiths.com/pronounce/cuda) | KOO-duh | /ˈkuːdə/ | `koo duh` |
| [daemon](https://voicesmiths.com/pronounce/daemon) | DEE-mun | /ˈdiːmən/ | `dee mun` |
| [Dart](https://voicesmiths.com/pronounce/dart) | DART | /dɑːt/ | `dart` |
| [Debian](https://voicesmiths.com/pronounce/debian) | DEB-ee-un | /ˈdɛbiən/ | `debb ee un` |
| [Deno](https://voicesmiths.com/pronounce/deno) | DEE-no | /ˈdiːnoʊ/ | `dee no` |
| [DevOps](https://voicesmiths.com/pronounce/devops) | DEV-ops | /ˈdɛvɒps/ | `dev ops` |
| [Django](https://voicesmiths.com/pronounce/django) | JANG-oh | /ˈdʒæŋɡoʊ/ | `jang oh` |
| [Docker](https://voicesmiths.com/pronounce/docker) | DOCK-er | /ˈdɒkər/ | `docker` |
| [Elixir](https://voicesmiths.com/pronounce/elixir) | ih-LIK-ser | /ɪˈlɪksər/ | `ih lick ser` |
| [emoji](https://voicesmiths.com/pronounce/emoji) | ih-MOH-jee | /ɪˈməʊ.dʒi/ | `ih moh jee` |
| [Erlang](https://voicesmiths.com/pronounce/erlang) | UR-lang | /ˈɜːlæŋ/ | `err lang` |
| [ESLint](https://voicesmiths.com/pronounce/eslint) | ES-lint | /ˌiː ɛs ˈlɪnt/ | `ee ess lint` |
| [etcd](https://voicesmiths.com/pronounce/etcd) | ET-see-dee | /ˈɛtsiːdiː/ | `et see dee` |
| [Ethereum](https://voicesmiths.com/pronounce/ethereum) | ih-THEER-ee-um | /ɪˈθɪəriəm/ | `ih theer ee um` |
| [Flask](https://voicesmiths.com/pronounce/flask) | FLAHSK | /flɑːsk/ | `flask` |
| [Flutter](https://voicesmiths.com/pronounce/flutter) | FLUT-er | /ˈflʌtə/ | `flutter` |
| [GIF](https://voicesmiths.com/pronounce/gif) | jif / gif | /dʒɪf/ or /ɡɪf/ | `jif` |
| [Git](https://voicesmiths.com/pronounce/git) | git | /ɡɪt/ | `ghit` |
| [GNOME](https://voicesmiths.com/pronounce/gnome) | guh-NOME | /ɡəˈnoʊm/ | `guh nome` |
| [GNU](https://voicesmiths.com/pronounce/gnu) | guh-NOO | /ɡəˈnuː/ | `guh noo` |
| [Go](https://voicesmiths.com/pronounce/golang) | go | /ɡoʊ/ | `go` |
| [Godot](https://voicesmiths.com/pronounce/godot) | GOD-oh | /ˈɡɒdoʊ/ | `god oh` |
| [Grafana](https://voicesmiths.com/pronounce/grafana) | gruh-FAH-nuh | /ɡrəˈfɑːnə/ | `gruh fah nuh` |
| [GraphQL](https://voicesmiths.com/pronounce/graphql) | graph-Q-L | /ˈɡræf kjuː ɛl/ | `graff cue ell` |
| [GUI](https://voicesmiths.com/pronounce/gui) | GOO-ee / G-U-I | /ˈɡuːi/ or /ˌdʒiː juː ˈaɪ/ | `goo ee` |
| [GUID](https://voicesmiths.com/pronounce/guid) | GOO-id | /ˈɡuː.ɪd/ | `goo id` |
| [Hadoop](https://voicesmiths.com/pronounce/hadoop) | huh-DOOP | /həˈduːp/ | `huh doop` |
| [iOS](https://voicesmiths.com/pronounce/ios) | i-O-S | /ˌaɪ oʊ ˈɛs/ | `eye oh ess` |
| [Jaeger](https://voicesmiths.com/pronounce/jaeger) | YAY-ger | /ˈjeɪɡər/ | `yay ger` |
| [Jenkins](https://voicesmiths.com/pronounce/jenkins) | JENG-kinz | /ˈdʒeŋkɪnz/ | `jenkins` |
| [Jinja](https://voicesmiths.com/pronounce/jinja) | JIN-jah | /ˈdʒɪndʒə/ | `jin jah` |
| [Jira](https://voicesmiths.com/pronounce/jira) | JEE-ruh | /ˈdʒiːrə/ | `jee ruh` |
| [JPEG](https://voicesmiths.com/pronounce/jpeg) | JAY-peg | /ˈdʒeɪ.peɡ/ | `jay peg` |
| [JSON](https://voicesmiths.com/pronounce/json) | JAY-sun | /ˈdʒeɪsən/ or /dʒeɪˈsɒn/ | `jay sun` |
| [Jupyter](https://voicesmiths.com/pronounce/jupyter) | JOO-pih-ter | /ˈdʒuːpɪtər/ | `joo pit er` |
| [JWT](https://voicesmiths.com/pronounce/jwt) | jot | /dʒɒt/ | `jot` |
| [Kafka](https://voicesmiths.com/pronounce/kafka) | KAHF-kuh | /ˈkɑːfkə/ | `kahf kuh` |
| [Kanban](https://voicesmiths.com/pronounce/kanban) | KAN-ban | /ˈkænbæn/ | `kan ban` |
| [Keras](https://voicesmiths.com/pronounce/keras) | KEH-ras | /ˈkɛrəs/ | `kerris` |
| [Knative](https://voicesmiths.com/pronounce/knative) | KAY-nay-tiv | /ˈkeɪneɪtɪv/ | `kay nay tiv` |
| [Kotlin](https://voicesmiths.com/pronounce/kotlin) | KOT-lin | /ˈkɒtlɪn/ | `kot lin` |
| [kubectl](https://voicesmiths.com/pronounce/kubectl) | cube-cuttle | /ˈkjuːb kʌtl/ | `cube cuttle` |
| [Kubernetes](https://voicesmiths.com/pronounce/kubernetes) | koo-ber-NET-eez | /ˌkuːbərˈnetiːz/ | `koo ber net ees` |
| [LaTeX](https://voicesmiths.com/pronounce/latex) | LAH-tek | /ˈlɑːtɛk/ | `lah tek` |
| [Linux](https://voicesmiths.com/pronounce/linux) | LIN-uks | /ˈlɪnəks/ | `linn ucks` |
| [LLaMA](https://voicesmiths.com/pronounce/llama) | LAH-muh | /ˈlɑː.mə/ | `lah muh` |
| [LLM](https://voicesmiths.com/pronounce/llm) | L-L-M | /ˌɛl ɛl ˈɛm/ | `ell ell em` |
| [Lua](https://voicesmiths.com/pronounce/lua) | LOO-ah | /ˈluː.ə/ | `loo uh` |
| [Matplotlib](https://voicesmiths.com/pronounce/matplotlib) | MAT-plot-lib | /ˈmætplɒtlɪb/ | `mat plot lib` |
| [Maven](https://voicesmiths.com/pronounce/maven) | MAY-vun | /ˈmeɪvən/ | `may vun` |
| [MongoDB](https://voicesmiths.com/pronounce/mongodb) | MON-go-D-B | /ˈmɒŋɡoʊ diː biː/ | `mon go dee bee` |
| [MySQL](https://voicesmiths.com/pronounce/mysql) | my-ess-cue-ELL | /ˌmaɪˌɛsˌkjuːˈɛl/ | `my ess cue ell` |
| [nginx](https://voicesmiths.com/pronounce/nginx) | engine-x | /ˈendʒɪn ɛks/ | `engine ex` |
| [NoSQL](https://voicesmiths.com/pronounce/nosql) | no-S-Q-L | /ˌnoʊ ˈɛs kjuː ˈɛl/ | `no ess cue ell` |
| [NuGet](https://voicesmiths.com/pronounce/nuget) | NEW-get | /ˈnjuːɡɛt/ | `new get` |
| [NumPy](https://voicesmiths.com/pronounce/numpy) | NUM-pie | /ˈnʌmpaɪ/ | `num pie` |
| [Nuxt](https://voicesmiths.com/pronounce/nuxt) | nuhkst | /nʌkst/ | `nukst` |
| [OAuth](https://voicesmiths.com/pronounce/oauth) | oh-AWTH | /oʊˈɔːθ/ | `oh awth` |
| [OCaml](https://voicesmiths.com/pronounce/ocaml) | oh-KAM-ul | /oʊˈkæməl/ | `oh kam ul` |
| [Ollama](https://voicesmiths.com/pronounce/ollama) | oh-LAH-muh | /oʊˈlɑːmə/ | `oh lah muh` |
| [pandas](https://voicesmiths.com/pronounce/pandas) | PAN-duhz | /ˈpændəz/ | `pan duhz` |
| [Perl](https://voicesmiths.com/pronounce/perl) | PURL | /pɜːl/ | `purl` |
| [pnpm](https://voicesmiths.com/pronounce/pnpm) | P-N-P-M | /ˌpiː ɛn piː ˈɛm/ | `pee en pee em` |
| [PostgreSQL](https://voicesmiths.com/pronounce/postgresql) | POST-gres-Q-L | /ˈpoʊstɡrɛs ˌkjuː ˈɛl/ | `post gress cue ell` |
| [Prisma](https://voicesmiths.com/pronounce/prisma) | PRIZ-muh | /ˈprɪzmə/ | `priz muh` |
| [Prometheus](https://voicesmiths.com/pronounce/prometheus) | pruh-MEE-thee-us | /prəˈmiːθiəs/ | `pruh mee thee us` |
| [Python](https://voicesmiths.com/pronounce/python) | PY-thon | /ˈpaɪθɒn/ | `pie thon` |
| [PyTorch](https://voicesmiths.com/pronounce/pytorch) | PIE-torch | /ˈpaɪ tɔːrtʃ/ | `pie torch` |
| [Qt](https://voicesmiths.com/pronounce/qt) | CUTE | /kjuːt/ | `cute` |
| [Qwen](https://voicesmiths.com/pronounce/qwen) | KWEN | /kwɛn/ | `kwen` |
| [RAG](https://voicesmiths.com/pronounce/rag) | rag | /ræɡ/ | `rag` |
| [React](https://voicesmiths.com/pronounce/react) | ree-AKT | /riˈækt/ | `ree act` |
| [Redis](https://voicesmiths.com/pronounce/redis) | RED-iss | /ˈrɛdɪs/ | `red iss` |
| [Redux](https://voicesmiths.com/pronounce/redux) | REE-ducks | /ˈriːdʌks/ | `ree ducks` |
| [regex](https://voicesmiths.com/pronounce/regex) | REG-ex / REJ-ex | /ˈrɛɡɛks/ or /ˈrɛdʒɛks/ | `regg ex` |
| [router](https://voicesmiths.com/pronounce/router) | ROO-ter | /ˈruːtə/ | `roo ter` |
| [Ruby](https://voicesmiths.com/pronounce/ruby) | ROO-bee | /ˈruːbi/ | `roo bee` |
| [Rust](https://voicesmiths.com/pronounce/rust) | rust | /rʌst/ | `rust` |
| [SaaS](https://voicesmiths.com/pronounce/saas) | sass | /sæs/ | `sass` |
| [Sass](https://voicesmiths.com/pronounce/sass) | sass | /sæs/ | `sass` |
| [Scala](https://voicesmiths.com/pronounce/scala) | SKAH-luh | /ˈskɑːlə/ | `skah luh` |
| [Scrum](https://voicesmiths.com/pronounce/scrum) | SKRUM | /skrʌm/ | `scrum` |
| [SCSI](https://voicesmiths.com/pronounce/scsi) | SKUZ-ee | /ˈskʌzi/ | `scuzzy` |
| [SQL](https://voicesmiths.com/pronounce/sql) | S-Q-L / sequel | /ˌɛs kjuː ˈɛl/ or /ˈsiːkwəl/ | `ess cue ell` |
| [SQLite](https://voicesmiths.com/pronounce/sqlite) | S-Q-L-ite | /ˌɛs kjuː ɛl ˈaɪt/ | `ess cue ell ite` |
| [SSH](https://voicesmiths.com/pronounce/ssh) | S-S-H | /ˌɛs ɛs ˈeɪtʃ/ | `ess ess aitch` |
| [sudo](https://voicesmiths.com/pronounce/sudo) | SOO-doo | /ˈsuːduː/ | `soo doo` |
| [SUSE](https://voicesmiths.com/pronounce/suse) | SOO-suh | /ˈsuːsə/ | `soo suh` |
| [Svelte](https://voicesmiths.com/pronounce/svelte) | svelt | /svɛlt/ | `svelt` |
| [Swagger](https://voicesmiths.com/pronounce/swagger) | SWAG-er | /ˈswæɡə/ | `swagger` |
| [Swift](https://voicesmiths.com/pronounce/swift) | SWIFT | /swɪft/ | `swift` |
| [TLS](https://voicesmiths.com/pronounce/tls) | T-L-S | /ˌtiː ɛl ˈɛs/ | `tee ell ess` |
| [Traefik](https://voicesmiths.com/pronounce/traefik) | TRAF-ik | /ˈtræfɪk/ | `traffic` |
| [tuple](https://voicesmiths.com/pronounce/tuple) | TOO-pul / TUH-pul | /ˈtuːpəl/ or /ˈtʌpəl/ | `too pul` |
| [Ubuntu](https://voicesmiths.com/pronounce/ubuntu) | oo-BOON-too | /ʊˈbʊntuː/ | `oo boon too` |
| [URL](https://voicesmiths.com/pronounce/url) | you-ar-EL | /ˌjuː.ɑːˈrel/ | `you are ell` |
| [Vim](https://voicesmiths.com/pronounce/vim) | VIM | /vɪm/ | `vim` |
| [Vite](https://voicesmiths.com/pronounce/vite) | veet | /viːt/ | `veet` |
| [Vue](https://voicesmiths.com/pronounce/vue) | VIEW | /vjuː/ | `view` |
| [webpack](https://voicesmiths.com/pronounce/webpack) | WEB-pack | /ˈwɛb pæk/ | `web pack` |
| [Wi-Fi](https://voicesmiths.com/pronounce/wifi) | WHY-fie | /ˈwaɪ faɪ/ | `why fie` |
| [Xcode](https://voicesmiths.com/pronounce/xcode) | X-code | /ˈɛks koʊd/ | `ex code` |
| [YAML](https://voicesmiths.com/pronounce/yaml) | YAM-ul | /ˈjæməl/ | `yam ul` |
| [Yarn](https://voicesmiths.com/pronounce/yarn) | YARN | /jɑːn/ | `yarn` |
| [Zig](https://voicesmiths.com/pronounce/zig) | ZIG | /zɪɡ/ | `zig` |
<!-- terms:end -->

## Corrections and new terms

Open an issue with the term, the reading you expect and a source (project docs, the author saying it in a talk, a dictionary). Readings are checked against the source before they are added; where a project has never said how to read its name, the page lists the common readings instead of picking one.

The files here are synced daily from [voicesmiths.com/pronounce](https://voicesmiths.com/pronounce/developers) by [`scripts/sync.mjs`](scripts/sync.mjs) (GitHub Actions), so a fix lands in both places.

## License

The lexicon data (`tech-terms.*`) is [CC BY 4.0](LICENSE): use it in anything, commercial included, with attribution. Please credit it as:

> Tech-term pronunciations from [VoiceSmiths](https://voicesmiths.com/pronounce/developers), CC BY 4.0

The sync script and examples are under the [MIT license](LICENSE-CODE).

---

**中文说明**：这是给 TTS 引擎用的技术词读音词典（PLS 格式），收录 nginx、kubectl、SQLite 这类 AI 配音常读错的开发者术语，可以直接导入 ElevenLabs、Azure、Amazon Polly。每个词都有[发音页](https://voicesmiths.com/pronounce/developers)，能对比听正确读法和常见错读。数据按 CC BY 4.0 授权，使用时请注明来源。
