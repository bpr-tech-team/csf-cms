# API zákaznického servisu CSF

Interní aplikace CSF předává údaje o zákaznících a servisních zakázkách přes `/api/service-sync`.

## Přechod z původního PHP rozhraní

Původní skript `prijem_dat.php` přijímal všechny čtyři operace na jedné adrese a vybíral je podle parametru `action`. V novém API vyberte operaci přímo adresou a parametr `action` vynechte. Metoda `GET`, parametr `auth` a názvy datových parametrů zůstávají stejné. Hodnota `auth` musí odpovídat klíči nastavenému v cílovém prostředí.

| Původní `action` | Nová adresa                              | Operace                                         |
| ---------------- | ---------------------------------------- | ----------------------------------------------- |
| `zak_novy`       | `GET /api/service-sync/customers/create` | Založení zákazníka podle `uid`                  |
| `zak_zmena`      | `GET /api/service-sync/customers/update` | Aktualizace nebo založení zákazníka podle `uid` |
| `oprava_nova`    | `GET /api/service-sync/repairs/create`   | Založení zakázky podle `repid`                  |
| `oprava_zmena`   | `GET /api/service-sync/repairs/update`   | Aktualizace nebo založení zakázky podle `repid` |

| Oblast                           | Původní `prijem_dat.php`                                                                                                          | Nové API                                                                                                                                                         |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Výsledek operace                 | Vracel textové hlášky, někdy se značkou `<br>`. Jednotlivým výsledkům skript výslovně nepřiřazoval HTTP statusy.                  | Výsledek je v HTTP statusu a JSON poli `ok`. Úspěch má status `200` a tělo `{"ok":true}`.                                                                        |
| Částečná aktualizace             | Při změně sestavoval vždy stejnou sadu běžných polí. Data přijetí a dokončení při změně zapisoval jen při neprázdné hodnotě.      | Aktualizují se pouze předaná pole. Prázdné datum znamená vynechané datum. Prázdný text se uloží jako prázdný řetězec.                                            |
| Opakované založení se stejným ID | Skript vždy zkusil provést `INSERT`. Výsledek závisel na databázi.                                                                | Platný požadavek `create` se stejným `uid` nebo `repid` vrátí `200` a ponechá stávající záznam beze změny.                                                       |
| Validace hodnot                  | Data převáděl přes PHP `strtotime`. Příznak dokončení a ID předával do databáze bez samostatné validace formátu v PHP.            | Přijímá platná kalendářní data ve formátu `DD.MM.RRRR`, příznak `success` má hodnotu `0` nebo `1` a ID musí být 32bitové celé číslo. Neplatný vstup vrátí `400`. |
| Úprava vstupu a hesla            | Před zápisem ořezával hodnoty a upravoval zpětná lomítka a znaky HTML. Takto zpracovanou hodnotu `code` zapisoval přímo do MySQL. | Z textových parametrů ořezává pouze `login`. Hodnotu `code` zpracuje přesně v doručené podobě a uloží její hash vytvořený pomocí `scrypt`.                       |

V obou verzích může operace aktualizace založit chybějící záznam. Při aktualizaci existujícího zákazníka zůstává jeho přihlašovací jméno stejné. Nové API při založení ověřuje také jedinečnost přihlašovacího jména bez ohledu na velikost písmen. Při kolizi vrátí `409`.

Srovnání vychází z dodaného zdrojového souboru `prijem_dat.php` a aktuální implementace projektu.

## Synchronizace

Zasílejte požadavky přes HTTPS. Parametry patří do URL a hodnoty kódujte jako UTF-8 s URL kódováním. Každý požadavek obsahuje právě jeden parametr `auth` s hodnotou serverové proměnné `CSF_SERVICE_SYNC_KEY`. Z URL v provozních záznamech odstraňte `auth` i případný parametr `code`.

Identifikátory `uid` a `repid` jsou celá čísla v desítkovém zápisu od `-2147483648` do `2147483647`. Opakovaný datový parametr nebo nulový znak v jeho hodnotě vyvolá chybu `400`. Při nastaveném klíči vrací opakovaný `auth` chybu `401`.

### Zákazníci

| Parametr | Založení  | Aktualizace                                | Význam                                                                        |
| -------- | --------- | ------------------------------------------ | ----------------------------------------------------------------------------- |
| `uid`    | Povinný   | Povinný                                    | ID zákazníka v interní aplikaci                                               |
| `login`  | Povinný   | Povinný při založení chybějícího zákazníka | Přihlašovací jméno. Okrajové mezery se odstraní.                              |
| `code`   | Povinný   | Povinný při založení chybějícího zákazníka | Neprázdné heslo. U existujícího zákazníka předaná hodnota nastaví nové heslo. |
| `comp`   | Volitelný | Volitelný                                  | Název společnosti                                                             |
| `uname`  | Volitelný | Volitelný                                  | Jméno kontaktní osoby                                                         |

Při aktualizaci existujícího zákazníka lze změnit `code`, `comp` a `uname`. Chcete-li ponechat heslo, parametr `code` vynechte. Hodnota `code=` vyvolá chybu `400`.

### Servisní zakázky

| Parametr    | Založení  | Aktualizace                            | Význam                                                    |
| ----------- | --------- | -------------------------------------- | --------------------------------------------------------- |
| `repid`     | Povinný   | Povinný                                | Číslo zakázky v interní aplikaci                          |
| `uid`       | Povinný   | Povinný při založení chybějící zakázky | ID zákazníka, kterému zakázka patří                       |
| `success`   | Povinný   | Povinný při založení chybějící zakázky | `0` — aktuální zakázka, `1` — ukončená zakázka v historii |
| `type`      | Volitelný | Volitelný                              | Typ opravy                                                |
| `dname`     | Volitelný | Volitelný                              | Název zařízení                                            |
| `dsn`       | Volitelný | Volitelný                              | Sériové číslo zařízení                                    |
| `state`     | Volitelný | Volitelný                              | Textový stav zakázky                                      |
| `startdate` | Volitelný | Volitelný                              | Datum přijetí ve formátu `DD.MM.RRRR`                     |
| `enddate`   | Volitelný | Volitelný                              | Datum dokončení ve formátu `DD.MM.RRRR`                   |

Při aktualizaci existující zakázky lze změnit také přiřazeného zákazníka předáním `uid`. Zakázku lze uložit před založením zákazníka. V jeho přehledu se objeví po založení účtu se stejným `uid`.

### Odpovědi synchronizace

| HTTP  | Tělo           | Význam                                                                    |
| ----- | -------------- | ------------------------------------------------------------------------- |
| `200` | `{"ok":true}`  | Požadavek byl zpracován. Platí také pro opakované založení se stejným ID. |
| `400` | `{"ok":false}` | Neplatné parametry nebo chybějící údaje potřebné k založení záznamu.      |
| `401` | `{"ok":false}` | Parametr `auth` chybí, opakuje se nebo neodpovídá klíči.                  |
| `409` | `{"ok":false}` | Při zakládání zákazníka už přihlašovací jméno patří jinému zákazníkovi.   |
| `500` | `{"ok":false}` | Interní chyba, například při zápisu do databáze.                          |
| `503` | `{"ok":false}` | Klíč `CSF_SERVICE_SYNC_KEY` na serveru chybí.                             |

Odpovědi obsahují `Cache-Control: no-store`. Metoda `HEAD` vrátí `405` s prázdným tělem a hlavičkou `Allow: GET, OPTIONS`.
