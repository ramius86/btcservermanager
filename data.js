window.BENCHMARK_DATA = {
  "lastUpdate": 1797115372479,
  "repoUrl": "https://github.com/ramius86/btcservermanager",
  "entries": {
    "BTC Server Manager Benchmarks": [
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "217066fbdaac58b086805d63b122677cc8e7ec79",
          "message": "feat(workshop): implement Arma 3 cryptographic signature verification and bikey auto-recovery\n\n- Add native Go parser and verifier for .bikey keys, .bisign signatures (v2/v3), and streaming .pbo integrity with RSA math\n- Support auto-extracting missing .bikey files directly from .bisign public key headers when installing or verifying mods\n- Add database migration 040 to track mod signature verification status and summary\n- Integrate signature verification and auto-recovery into mod installation flow\n- Expose verification endpoints in API and broadcast real-time status updates over WebSocket\n- Add UI badges on mod cards and interactive Arma 3 Signature Verification dialog in Settings",
          "timestamp": "2026-10-14T21:01:33+02:00",
          "tree_id": "6c7a7f5ebe44c552463be0fd61d1b750aed22fd2",
          "url": "https://github.com/ramius86/btcservermanager/commit/217066fbdaac58b086805d63b122677cc8e7ec79"
        },
        "date": 1792004628196,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 40707,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "29467 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 40707,
            "unit": "ns/op",
            "extra": "29467 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "29467 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "29467 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 38052,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "31352 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 38052,
            "unit": "ns/op",
            "extra": "31352 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "31352 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "31352 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 20.01,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "58446272 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 20.01,
            "unit": "ns/op",
            "extra": "58446272 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "58446272 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "58446272 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 278.9,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4244857 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 278.9,
            "unit": "ns/op",
            "extra": "4244857 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4244857 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4244857 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 112452,
            "unit": "ns/op\t   63936 B/op\t     948 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 112452,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63936,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 60693,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "19791 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 60693,
            "unit": "ns/op",
            "extra": "19791 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "19791 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "19791 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 316641,
            "unit": "ns/op\t   61178 B/op\t     718 allocs/op",
            "extra": "3806 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 316641,
            "unit": "ns/op",
            "extra": "3806 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61178,
            "unit": "B/op",
            "extra": "3806 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "3806 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 4722,
            "unit": "ns/op\t     506 B/op\t       9 allocs/op",
            "extra": "245704 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 4722,
            "unit": "ns/op",
            "extra": "245704 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 506,
            "unit": "B/op",
            "extra": "245704 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "245704 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 34216,
            "unit": "ns/op\t    6371 B/op\t      85 allocs/op",
            "extra": "33748 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 34216,
            "unit": "ns/op",
            "extra": "33748 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6371,
            "unit": "B/op",
            "extra": "33748 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "33748 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 16544,
            "unit": "ns/op\t    4497 B/op\t      81 allocs/op",
            "extra": "69367 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 16544,
            "unit": "ns/op",
            "extra": "69367 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4497,
            "unit": "B/op",
            "extra": "69367 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "69367 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 73837,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "16368 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 73837,
            "unit": "ns/op",
            "extra": "16368 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "16368 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "16368 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 5223,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "227683 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 5223,
            "unit": "ns/op",
            "extra": "227683 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "227683 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "227683 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 22233,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "54072 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 22233,
            "unit": "ns/op",
            "extra": "54072 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "54072 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "54072 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 2014,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "589572 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 2014,
            "unit": "ns/op",
            "extra": "589572 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "589572 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "589572 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 600.6,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "1998048 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 600.6,
            "unit": "ns/op",
            "extra": "1998048 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "1998048 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1998048 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 10.61,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 10.61,
            "unit": "ns/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 27232,
            "unit": "ns/op\t    1611 B/op\t      35 allocs/op",
            "extra": "45151 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 27232,
            "unit": "ns/op",
            "extra": "45151 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1611,
            "unit": "B/op",
            "extra": "45151 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "45151 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 10141,
            "unit": "ns/op\t     352 B/op\t       7 allocs/op",
            "extra": "119389 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 10141,
            "unit": "ns/op",
            "extra": "119389 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "119389 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "119389 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 2663,
            "unit": "ns/op\t     286 B/op\t       7 allocs/op",
            "extra": "463020 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2663,
            "unit": "ns/op",
            "extra": "463020 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 286,
            "unit": "B/op",
            "extra": "463020 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "463020 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 2088,
            "unit": "ns/op\t     337 B/op\t       7 allocs/op",
            "extra": "586816 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2088,
            "unit": "ns/op",
            "extra": "586816 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 337,
            "unit": "B/op",
            "extra": "586816 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "586816 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 1116,
            "unit": "ns/op\t     282 B/op\t       7 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1116,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 282,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 223271,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "5146 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 223271,
            "unit": "ns/op",
            "extra": "5146 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "5146 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "5146 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 250.6,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "4807782 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 250.6,
            "unit": "ns/op",
            "extra": "4807782 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "4807782 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "4807782 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "609303fe911f8ad045ee886514d3852d121fd58e",
          "message": "fix(workshop): support sqfc in v3 signatures, add live verification progress, and fix null safety\n\n- Include .sqfc compiled SQF bytecode in BISign V3 filehash whitelist (resolves false signature mismatches on CBA and modern mods)\n- Stream real-time mod verification progress over WebSocket to eliminate UI freeze\n- Add live progress bar with percentage and current mod indicator in SignatureVerificationDialog\n- Fix null safety crash when PBOs have empty or null bisignFiles\n- Increase PBO reader streaming buffer to 256KB for faster hashing of large archives",
          "timestamp": "2026-10-15T20:29:21+02:00",
          "tree_id": "ed8009d3755835bcfdbb4c1fa2c3b56962c1dd2c",
          "url": "https://github.com/ramius86/btcservermanager/commit/609303fe911f8ad045ee886514d3852d121fd58e"
        },
        "date": 1792089135649,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 26338,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "45060 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 26338,
            "unit": "ns/op",
            "extra": "45060 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "45060 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "45060 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 24729,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "48909 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 24729,
            "unit": "ns/op",
            "extra": "48909 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "48909 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "48909 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 10.92,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 10.92,
            "unit": "ns/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 154.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "7760628 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 154.6,
            "unit": "ns/op",
            "extra": "7760628 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "7760628 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7760628 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 60140,
            "unit": "ns/op\t   63937 B/op\t     948 allocs/op",
            "extra": "20137 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 60140,
            "unit": "ns/op",
            "extra": "20137 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63937,
            "unit": "B/op",
            "extra": "20137 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "20137 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 32394,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "36736 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 32394,
            "unit": "ns/op",
            "extra": "36736 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "36736 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "36736 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 171336,
            "unit": "ns/op\t   61267 B/op\t     718 allocs/op",
            "extra": "6669 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 171336,
            "unit": "ns/op",
            "extra": "6669 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61267,
            "unit": "B/op",
            "extra": "6669 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "6669 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 2687,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "468591 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 2687,
            "unit": "ns/op",
            "extra": "468591 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "468591 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "468591 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 18823,
            "unit": "ns/op\t    6370 B/op\t      85 allocs/op",
            "extra": "63064 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 18823,
            "unit": "ns/op",
            "extra": "63064 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6370,
            "unit": "B/op",
            "extra": "63064 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "63064 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 9022,
            "unit": "ns/op\t    4497 B/op\t      81 allocs/op",
            "extra": "132073 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 9022,
            "unit": "ns/op",
            "extra": "132073 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4497,
            "unit": "B/op",
            "extra": "132073 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "132073 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 44053,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "28534 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 44053,
            "unit": "ns/op",
            "extra": "28534 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "28534 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "28534 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 2807,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "447387 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 2807,
            "unit": "ns/op",
            "extra": "447387 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "447387 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "447387 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 13100,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "86656 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 13100,
            "unit": "ns/op",
            "extra": "86656 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "86656 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "86656 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1177,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1177,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 352.6,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "3391549 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 352.6,
            "unit": "ns/op",
            "extra": "3391549 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "3391549 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "3391549 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 6.148,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "195636352 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 6.148,
            "unit": "ns/op",
            "extra": "195636352 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "195636352 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "195636352 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 14813,
            "unit": "ns/op\t    1603 B/op\t      35 allocs/op",
            "extra": "80842 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 14813,
            "unit": "ns/op",
            "extra": "80842 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1603,
            "unit": "B/op",
            "extra": "80842 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "80842 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 5388,
            "unit": "ns/op\t     353 B/op\t       7 allocs/op",
            "extra": "218544 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 5388,
            "unit": "ns/op",
            "extra": "218544 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 353,
            "unit": "B/op",
            "extra": "218544 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "218544 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 1410,
            "unit": "ns/op\t     287 B/op\t       7 allocs/op",
            "extra": "900182 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1410,
            "unit": "ns/op",
            "extra": "900182 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 287,
            "unit": "B/op",
            "extra": "900182 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "900182 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 1094,
            "unit": "ns/op\t     336 B/op\t       7 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1094,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 567.2,
            "unit": "ns/op\t     289 B/op\t       7 allocs/op",
            "extra": "2077699 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 567.2,
            "unit": "ns/op",
            "extra": "2077699 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 289,
            "unit": "B/op",
            "extra": "2077699 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2077699 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 102972,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 102972,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 128.9,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "8987064 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 128.9,
            "unit": "ns/op",
            "extra": "8987064 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "8987064 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "8987064 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "c145ebcde5be23a18c5ee6b87b87e2b88e2f4748",
          "message": "fix(workshop): cache signature reports, avoid auto-run on dialog open, and support obfuscated PBOs\n\n- Load existing/cached verification reports on dialog open instead of auto-triggering full verification\n- Add GET /api/mod/signatures endpoint backed by in-memory report cache and DB metadata\n- Add explicit 'Re-verify All' / 'Run Verification' button for user-triggered execution\n- Support Mikero-obfuscated PBOs (e.g. PedagneMod) where whole-archive Sig1 matches but internal header tables are scrambled\n- Implement candidate key staging in auto-recovery: unverified keys are never saved to serverKeysDir or mod.BiKeys when signature verification fails (e.g. Modular Interior)\n- Add distinct UI badges and detailed error reporting when key extraction is attempted but fails due to mismatched author files",
          "timestamp": "2026-10-15T21:05:49+02:00",
          "tree_id": "306fb9eedea79091e51951e22ca7e958a94b3404",
          "url": "https://github.com/ramius86/btcservermanager/commit/c145ebcde5be23a18c5ee6b87b87e2b88e2f4748"
        },
        "date": 1792091367664,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 42148,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "27616 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 42148,
            "unit": "ns/op",
            "extra": "27616 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "27616 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "27616 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 39435,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "28713 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 39435,
            "unit": "ns/op",
            "extra": "28713 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "28713 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "28713 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 19.07,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "61709246 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 19.07,
            "unit": "ns/op",
            "extra": "61709246 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "61709246 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "61709246 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 231.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5179081 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 231.6,
            "unit": "ns/op",
            "extra": "5179081 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5179081 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5179081 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 111844,
            "unit": "ns/op\t   63937 B/op\t     948 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 111844,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63937,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 60169,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "19972 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 60169,
            "unit": "ns/op",
            "extra": "19972 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "19972 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "19972 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 315603,
            "unit": "ns/op\t   61241 B/op\t     718 allocs/op",
            "extra": "3699 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 315603,
            "unit": "ns/op",
            "extra": "3699 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61241,
            "unit": "B/op",
            "extra": "3699 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "3699 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 4715,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "239708 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 4715,
            "unit": "ns/op",
            "extra": "239708 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "239708 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "239708 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 33068,
            "unit": "ns/op\t    6371 B/op\t      85 allocs/op",
            "extra": "36134 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 33068,
            "unit": "ns/op",
            "extra": "36134 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6371,
            "unit": "B/op",
            "extra": "36134 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "36134 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 16595,
            "unit": "ns/op\t    4497 B/op\t      81 allocs/op",
            "extra": "74559 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 16595,
            "unit": "ns/op",
            "extra": "74559 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4497,
            "unit": "B/op",
            "extra": "74559 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "74559 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 83466,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "14240 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 83466,
            "unit": "ns/op",
            "extra": "14240 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "14240 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "14240 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 5500,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "212926 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 5500,
            "unit": "ns/op",
            "extra": "212926 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "212926 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "212926 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 22358,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "53794 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 22358,
            "unit": "ns/op",
            "extra": "53794 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "53794 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "53794 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 2067,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "563476 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 2067,
            "unit": "ns/op",
            "extra": "563476 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "563476 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "563476 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 603.6,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "1985320 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 603.6,
            "unit": "ns/op",
            "extra": "1985320 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "1985320 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1985320 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 10.62,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 10.62,
            "unit": "ns/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 27352,
            "unit": "ns/op\t    1612 B/op\t      35 allocs/op",
            "extra": "44149 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 27352,
            "unit": "ns/op",
            "extra": "44149 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1612,
            "unit": "B/op",
            "extra": "44149 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "44149 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 10067,
            "unit": "ns/op\t     352 B/op\t       7 allocs/op",
            "extra": "117684 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 10067,
            "unit": "ns/op",
            "extra": "117684 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "117684 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "117684 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 2841,
            "unit": "ns/op\t     280 B/op\t       7 allocs/op",
            "extra": "420948 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2841,
            "unit": "ns/op",
            "extra": "420948 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 280,
            "unit": "B/op",
            "extra": "420948 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "420948 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 2075,
            "unit": "ns/op\t     337 B/op\t       7 allocs/op",
            "extra": "558638 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2075,
            "unit": "ns/op",
            "extra": "558638 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 337,
            "unit": "B/op",
            "extra": "558638 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "558638 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 1186,
            "unit": "ns/op\t     282 B/op\t       7 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1186,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 282,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 214979,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "5541 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 214979,
            "unit": "ns/op",
            "extra": "5541 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "5541 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "5541 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 251,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "4840314 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 251,
            "unit": "ns/op",
            "extra": "4840314 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "4840314 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "4840314 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "976285192d80309aab7466f3e1ca8bbd4f31b490",
          "message": "fix(workshop): persist signature reports to disk cache and preserve state across restarts",
          "timestamp": "2026-10-15T21:29:45+02:00",
          "tree_id": "4128611fac8f6d51bdcaacb5f098fec59be2ec93",
          "url": "https://github.com/ramius86/btcservermanager/commit/976285192d80309aab7466f3e1ca8bbd4f31b490"
        },
        "date": 1792092704607,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 44087,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "27190 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 44087,
            "unit": "ns/op",
            "extra": "27190 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "27190 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "27190 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 41619,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "28743 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 41619,
            "unit": "ns/op",
            "extra": "28743 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "28743 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "28743 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 18.7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "63714541 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 18.7,
            "unit": "ns/op",
            "extra": "63714541 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "63714541 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "63714541 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 267.9,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4513053 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 267.9,
            "unit": "ns/op",
            "extra": "4513053 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4513053 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4513053 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 107336,
            "unit": "ns/op\t   63937 B/op\t     948 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 107336,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63937,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 57376,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "20863 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 57376,
            "unit": "ns/op",
            "extra": "20863 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "20863 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "20863 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 304774,
            "unit": "ns/op\t   61275 B/op\t     718 allocs/op",
            "extra": "3828 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 304774,
            "unit": "ns/op",
            "extra": "3828 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61275,
            "unit": "B/op",
            "extra": "3828 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "3828 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 4697,
            "unit": "ns/op\t     504 B/op\t       9 allocs/op",
            "extra": "245431 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 4697,
            "unit": "ns/op",
            "extra": "245431 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 504,
            "unit": "B/op",
            "extra": "245431 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "245431 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 31416,
            "unit": "ns/op\t    6371 B/op\t      85 allocs/op",
            "extra": "37875 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 31416,
            "unit": "ns/op",
            "extra": "37875 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6371,
            "unit": "B/op",
            "extra": "37875 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "37875 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 15411,
            "unit": "ns/op\t    4498 B/op\t      81 allocs/op",
            "extra": "77972 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 15411,
            "unit": "ns/op",
            "extra": "77972 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4498,
            "unit": "B/op",
            "extra": "77972 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "77972 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 74671,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "16106 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 74671,
            "unit": "ns/op",
            "extra": "16106 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "16106 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "16106 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 4748,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "245185 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 4748,
            "unit": "ns/op",
            "extra": "245185 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "245185 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "245185 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 20627,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "57525 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 20627,
            "unit": "ns/op",
            "extra": "57525 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "57525 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "57525 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1861,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "628819 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1861,
            "unit": "ns/op",
            "extra": "628819 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "628819 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "628819 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 582.8,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "2049388 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 582.8,
            "unit": "ns/op",
            "extra": "2049388 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "2049388 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2049388 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 10.93,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 10.93,
            "unit": "ns/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 25636,
            "unit": "ns/op\t    1609 B/op\t      35 allocs/op",
            "extra": "46927 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 25636,
            "unit": "ns/op",
            "extra": "46927 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1609,
            "unit": "B/op",
            "extra": "46927 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "46927 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 9681,
            "unit": "ns/op\t     352 B/op\t       7 allocs/op",
            "extra": "122780 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 9681,
            "unit": "ns/op",
            "extra": "122780 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "122780 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "122780 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 2427,
            "unit": "ns/op\t     285 B/op\t       7 allocs/op",
            "extra": "471688 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2427,
            "unit": "ns/op",
            "extra": "471688 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 285,
            "unit": "B/op",
            "extra": "471688 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "471688 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 2075,
            "unit": "ns/op\t     337 B/op\t       7 allocs/op",
            "extra": "551619 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2075,
            "unit": "ns/op",
            "extra": "551619 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 337,
            "unit": "B/op",
            "extra": "551619 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "551619 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 1076,
            "unit": "ns/op\t     282 B/op\t       7 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1076,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 282,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 218654,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "5497 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 218654,
            "unit": "ns/op",
            "extra": "5497 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "5497 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "5497 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 248.1,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "4865690 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 248.1,
            "unit": "ns/op",
            "extra": "4865690 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "4865690 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "4865690 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "00b4cbd754832c60b02fdd503ac6869ef827a651",
          "message": "fix: harden uploads, executor queueing and signature parsing, bump Go to 1.26.10\n\nEnforce a request body limit on scenario, preset and file-manager uploads:\nhttp.MaxBytesReader now rejects oversized bodies with 413 instead of relying on\nmultipart memory caps, which could buffer arbitrary payloads in RAM.\n\nMake steamcmd Executor.Submit non-blocking. A full queue or a stopped executor\nnow fails the job and closes Done, so a caller can no longer wait forever on a\nsubmission that was never accepted.\n\nReject undersized keys in PadHash and GenerateHashes and cap .bisign signature\nreads at 1 KiB per key, so a malformed signature file cannot drive unbounded\nreads or panic the verifier.\n\nResolve the real DayZ executable in dry-run (exe, then exe_x64) and fail\nexplicitly instead of assuming a file name; run the child Wait in a goroutine\nwith kill and drain in defer so crash detection cannot hang.\n\nAcquire the Reforger scenario sync semaphore inside the goroutine, so a PUT is\nno longer held past the server write timeout, and make the installations GET\nread-only: respond first, then persist in the background with a 5 s timeout and\na single server fetch instead of one query per installation.\n\nAlign the mod metadata WebSocket event with EvtModMetadataUpdated, add migration\n041 for the foreign keys that had no index, and fix the Reforger security tab so\nthe switches drive battlEye and visible rather than disableAI and fastValidation.\n\nRaise the Go toolchain to 1.26.10 to clear GO-2026-6809 (crypto/x509) and\nrefresh backend and frontend dependencies, so govulncheck passes again in\npre-commit and CI. The hook now runs the local TypeScript compiler through node\ninstead of the nvm4w npx shim, and .gitattributes keeps it at LF.\n\nAdd tests for upload limits, queue saturation, signature parsing limits and\nexecutable resolution.",
          "timestamp": "2026-11-02T17:39:47+01:00",
          "tree_id": "1cb3c8beaa7f76e171f58006b0f40bcfe3954e5d",
          "url": "https://github.com/ramius86/btcservermanager/commit/00b4cbd754832c60b02fdd503ac6869ef827a651"
        },
        "date": 1793637691274,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 41521,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "28266 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 41521,
            "unit": "ns/op",
            "extra": "28266 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "28266 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "28266 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 38676,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "31168 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 38676,
            "unit": "ns/op",
            "extra": "31168 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "31168 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "31168 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 19.2,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "58814092 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 19.2,
            "unit": "ns/op",
            "extra": "58814092 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "58814092 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "58814092 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 244.9,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4894204 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 244.9,
            "unit": "ns/op",
            "extra": "4894204 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4894204 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4894204 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 115970,
            "unit": "ns/op\t   63937 B/op\t     948 allocs/op",
            "extra": "10310 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 115970,
            "unit": "ns/op",
            "extra": "10310 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63937,
            "unit": "B/op",
            "extra": "10310 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "10310 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 63397,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "18838 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 63397,
            "unit": "ns/op",
            "extra": "18838 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "18838 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "18838 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 317033,
            "unit": "ns/op\t   61361 B/op\t     718 allocs/op",
            "extra": "3572 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 317033,
            "unit": "ns/op",
            "extra": "3572 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61361,
            "unit": "B/op",
            "extra": "3572 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "3572 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 4899,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "230605 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 4899,
            "unit": "ns/op",
            "extra": "230605 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "230605 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "230605 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 34427,
            "unit": "ns/op\t    6371 B/op\t      85 allocs/op",
            "extra": "34542 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 34427,
            "unit": "ns/op",
            "extra": "34542 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6371,
            "unit": "B/op",
            "extra": "34542 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "34542 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 16707,
            "unit": "ns/op\t    4498 B/op\t      81 allocs/op",
            "extra": "72054 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 16707,
            "unit": "ns/op",
            "extra": "72054 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4498,
            "unit": "B/op",
            "extra": "72054 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "72054 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 75740,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "15778 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 75740,
            "unit": "ns/op",
            "extra": "15778 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "15778 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "15778 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 5412,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "213718 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 5412,
            "unit": "ns/op",
            "extra": "213718 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "213718 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "213718 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 22849,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "52083 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 22849,
            "unit": "ns/op",
            "extra": "52083 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "52083 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "52083 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 2004,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "597529 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 2004,
            "unit": "ns/op",
            "extra": "597529 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "597529 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "597529 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 601.6,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "1992934 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 601.6,
            "unit": "ns/op",
            "extra": "1992934 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "1992934 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1992934 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 10.65,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 10.65,
            "unit": "ns/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 27859,
            "unit": "ns/op\t    1594 B/op\t      35 allocs/op",
            "extra": "43969 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 27859,
            "unit": "ns/op",
            "extra": "43969 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1594,
            "unit": "B/op",
            "extra": "43969 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "43969 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 10004,
            "unit": "ns/op\t     352 B/op\t       7 allocs/op",
            "extra": "117476 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 10004,
            "unit": "ns/op",
            "extra": "117476 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "117476 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "117476 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 2769,
            "unit": "ns/op\t     288 B/op\t       7 allocs/op",
            "extra": "445922 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2769,
            "unit": "ns/op",
            "extra": "445922 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 288,
            "unit": "B/op",
            "extra": "445922 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "445922 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 2144,
            "unit": "ns/op\t     337 B/op\t       7 allocs/op",
            "extra": "581556 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2144,
            "unit": "ns/op",
            "extra": "581556 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 337,
            "unit": "B/op",
            "extra": "581556 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "581556 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 1185,
            "unit": "ns/op\t     284 B/op\t       7 allocs/op",
            "extra": "952359 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1185,
            "unit": "ns/op",
            "extra": "952359 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 284,
            "unit": "B/op",
            "extra": "952359 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "952359 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 218580,
            "unit": "ns/op\t   24001 B/op\t    1000 allocs/op",
            "extra": "5002 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 218580,
            "unit": "ns/op",
            "extra": "5002 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24001,
            "unit": "B/op",
            "extra": "5002 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "5002 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 248.2,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "4729442 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 248.2,
            "unit": "ns/op",
            "extra": "4729442 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "4729442 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "4729442 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4de1acc036903edd5bab57441447ff1d67540a99",
          "message": "Merge pull request #92 from ramius86/dependabot/docker/backend/golang-1.27.3-alpine\n\nchore(deps): bump golang from 1.26.10-alpine to 1.27.3-alpine in /backend",
          "timestamp": "2026-11-02T17:48:50+01:00",
          "tree_id": "8dcc2d0ceb227c7b66ba83fb9723e2aecd49da81",
          "url": "https://github.com/ramius86/btcservermanager/commit/4de1acc036903edd5bab57441447ff1d67540a99"
        },
        "date": 1793638200508,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 27488,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "44168 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 27488,
            "unit": "ns/op",
            "extra": "44168 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "44168 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "44168 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 26075,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "46640 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 26075,
            "unit": "ns/op",
            "extra": "46640 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "46640 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "46640 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 11.3,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 11.3,
            "unit": "ns/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 160,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "7226433 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 160,
            "unit": "ns/op",
            "extra": "7226433 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "7226433 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7226433 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 60332,
            "unit": "ns/op\t   63936 B/op\t     948 allocs/op",
            "extra": "19818 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 60332,
            "unit": "ns/op",
            "extra": "19818 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63936,
            "unit": "B/op",
            "extra": "19818 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "19818 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 35223,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "35746 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 35223,
            "unit": "ns/op",
            "extra": "35746 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "35746 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "35746 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 174139,
            "unit": "ns/op\t   61292 B/op\t     718 allocs/op",
            "extra": "6434 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 174139,
            "unit": "ns/op",
            "extra": "6434 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61292,
            "unit": "B/op",
            "extra": "6434 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "6434 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 2623,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "435576 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 2623,
            "unit": "ns/op",
            "extra": "435576 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "435576 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "435576 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 18777,
            "unit": "ns/op\t    6370 B/op\t      85 allocs/op",
            "extra": "62323 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 18777,
            "unit": "ns/op",
            "extra": "62323 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6370,
            "unit": "B/op",
            "extra": "62323 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "62323 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 9080,
            "unit": "ns/op\t    4497 B/op\t      81 allocs/op",
            "extra": "132908 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 9080,
            "unit": "ns/op",
            "extra": "132908 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4497,
            "unit": "B/op",
            "extra": "132908 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "132908 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 42354,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "28198 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 42354,
            "unit": "ns/op",
            "extra": "28198 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "28198 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "28198 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 2774,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "428929 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 2774,
            "unit": "ns/op",
            "extra": "428929 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "428929 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "428929 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 12947,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "92018 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 12947,
            "unit": "ns/op",
            "extra": "92018 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "92018 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "92018 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1190,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1190,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 334.9,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "3557830 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 334.9,
            "unit": "ns/op",
            "extra": "3557830 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "3557830 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "3557830 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 6.021,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "200753473 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 6.021,
            "unit": "ns/op",
            "extra": "200753473 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "200753473 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "200753473 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 15797,
            "unit": "ns/op\t    1610 B/op\t      35 allocs/op",
            "extra": "78736 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 15797,
            "unit": "ns/op",
            "extra": "78736 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1610,
            "unit": "B/op",
            "extra": "78736 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "78736 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 5631,
            "unit": "ns/op\t     352 B/op\t       7 allocs/op",
            "extra": "206922 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 5631,
            "unit": "ns/op",
            "extra": "206922 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "206922 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "206922 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 1512,
            "unit": "ns/op\t     282 B/op\t       7 allocs/op",
            "extra": "801392 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1512,
            "unit": "ns/op",
            "extra": "801392 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 282,
            "unit": "B/op",
            "extra": "801392 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "801392 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 1153,
            "unit": "ns/op\t     336 B/op\t       7 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1153,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 615,
            "unit": "ns/op\t     282 B/op\t       7 allocs/op",
            "extra": "1949391 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 615,
            "unit": "ns/op",
            "extra": "1949391 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 282,
            "unit": "B/op",
            "extra": "1949391 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1949391 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 105569,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "9727 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 105569,
            "unit": "ns/op",
            "extra": "9727 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "9727 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "9727 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 131.4,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "8797992 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 131.4,
            "unit": "ns/op",
            "extra": "8797992 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "8797992 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "8797992 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "da208a186a940231cdea7c1d5fa6486b36a3876f",
          "message": "fix: render configs before saving and write them atomically\n\nServer configs were written straight to their final path after the database\nrow had already been updated, so a failed template or an interrupted write\nleft a truncated file that stopped the server from starting. Configs are now\nrendered with Prepare, saved, then materialised with Commit through a\ntemp-file-plus-rename helper, and the File Manager, custom names and scenario\nhandlers use the same path.\n\nAlso close the smaller holes from the audit: DELETE /api/logs/all requires an\nexplicit type, decodeServer rejects unknown fields, custom names reads a\nbounded body, and the log viewer parses file names, paging offsets and\ninstall status through shared helpers, so experimental DayZ logs stay live,\nstreamed lines no longer corrupt the paging offset and a failed installation\nstops looking active. Those helpers ship with Vitest, wired into CI and the\npre-commit hook.",
          "timestamp": "2026-11-02T18:01:58+01:00",
          "tree_id": "1ed4701b5b3a89cc336750e2b7ce24c1a0e60119",
          "url": "https://github.com/ramius86/btcservermanager/commit/da208a186a940231cdea7c1d5fa6486b36a3876f"
        },
        "date": 1793639011406,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 40898,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "28405 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 40898,
            "unit": "ns/op",
            "extra": "28405 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "28405 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "28405 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 37876,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "31590 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 37876,
            "unit": "ns/op",
            "extra": "31590 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "31590 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "31590 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 19.06,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "60480624 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 19.06,
            "unit": "ns/op",
            "extra": "60480624 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "60480624 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "60480624 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 288.5,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4161086 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 288.5,
            "unit": "ns/op",
            "extra": "4161086 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4161086 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4161086 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 112715,
            "unit": "ns/op\t   63937 B/op\t     948 allocs/op",
            "extra": "9127 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 112715,
            "unit": "ns/op",
            "extra": "9127 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63937,
            "unit": "B/op",
            "extra": "9127 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "9127 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 61036,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "19683 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 61036,
            "unit": "ns/op",
            "extra": "19683 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "19683 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "19683 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 306898,
            "unit": "ns/op\t   61337 B/op\t     718 allocs/op",
            "extra": "3624 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 306898,
            "unit": "ns/op",
            "extra": "3624 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61337,
            "unit": "B/op",
            "extra": "3624 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "3624 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 4692,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "247994 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 4692,
            "unit": "ns/op",
            "extra": "247994 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "247994 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "247994 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 33155,
            "unit": "ns/op\t    6371 B/op\t      85 allocs/op",
            "extra": "35325 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 33155,
            "unit": "ns/op",
            "extra": "35325 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6371,
            "unit": "B/op",
            "extra": "35325 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "35325 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 16431,
            "unit": "ns/op\t    4498 B/op\t      81 allocs/op",
            "extra": "73947 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 16431,
            "unit": "ns/op",
            "extra": "73947 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4498,
            "unit": "B/op",
            "extra": "73947 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "73947 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 80994,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "14880 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 80994,
            "unit": "ns/op",
            "extra": "14880 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "14880 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "14880 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 5144,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "228201 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 5144,
            "unit": "ns/op",
            "extra": "228201 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "228201 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "228201 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 22348,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "54742 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 22348,
            "unit": "ns/op",
            "extra": "54742 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "54742 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "54742 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1940,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "627642 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1940,
            "unit": "ns/op",
            "extra": "627642 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "627642 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "627642 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 597.8,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "2003392 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 597.8,
            "unit": "ns/op",
            "extra": "2003392 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "2003392 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2003392 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 10.67,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 10.67,
            "unit": "ns/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 27267,
            "unit": "ns/op\t    1600 B/op\t      35 allocs/op",
            "extra": "43599 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 27267,
            "unit": "ns/op",
            "extra": "43599 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1600,
            "unit": "B/op",
            "extra": "43599 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "43599 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 9975,
            "unit": "ns/op\t     353 B/op\t       7 allocs/op",
            "extra": "117264 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 9975,
            "unit": "ns/op",
            "extra": "117264 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 353,
            "unit": "B/op",
            "extra": "117264 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "117264 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 2761,
            "unit": "ns/op\t     289 B/op\t       7 allocs/op",
            "extra": "446838 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2761,
            "unit": "ns/op",
            "extra": "446838 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 289,
            "unit": "B/op",
            "extra": "446838 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "446838 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 2062,
            "unit": "ns/op\t     337 B/op\t       7 allocs/op",
            "extra": "598651 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2062,
            "unit": "ns/op",
            "extra": "598651 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 337,
            "unit": "B/op",
            "extra": "598651 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "598651 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 1185,
            "unit": "ns/op\t     282 B/op\t       7 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1185,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 282,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 213951,
            "unit": "ns/op\t   24002 B/op\t    1000 allocs/op",
            "extra": "5152 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 213951,
            "unit": "ns/op",
            "extra": "5152 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24002,
            "unit": "B/op",
            "extra": "5152 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "5152 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 243.3,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "4913274 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 243.3,
            "unit": "ns/op",
            "extra": "4913274 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "4913274 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "4913274 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "b0058f72b556dc362df962ca53f266f4fe2171a8",
          "message": "fix: tighten preset handling, mod updates and log truncation reporting\n\nMod preset import/export only understands the Arma 3 Launcher HTML format, so a\nnon-Arma 3 serverType is now refused instead of filing Workshop ids into another\ngame's catalogue; partial preset updates keep name and type, and the export\nbutton is hidden for non-Arma 3 presets.\n\n\"Update all mods\" re-downloads only the mods flagged by the metadata check\ninstead of the whole catalogue, non-.pbo scenario uploads are rejected, and\nterminal install statuses (including ERROR) clear the in-progress state\neverywhere.\n\nLog reads report a truncated window so the viewer stops paging instead of\npresenting a partial file, .bikey files and the signature cache are written\natomically, and SECRET_KEY placeholders or keys shorter than 32 characters are\nrefused rather than encrypting Steam credentials.",
          "timestamp": "2026-11-02T18:20:51+01:00",
          "tree_id": "04307e26fde59a9a1ddd01739285896a82f1cf31",
          "url": "https://github.com/ramius86/btcservermanager/commit/b0058f72b556dc362df962ca53f266f4fe2171a8"
        },
        "date": 1793640139963,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 33724,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "36361 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 33724,
            "unit": "ns/op",
            "extra": "36361 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "36361 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "36361 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 34703,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "34617 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 34703,
            "unit": "ns/op",
            "extra": "34617 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "34617 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "34617 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 16.8,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "73613014 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 16.8,
            "unit": "ns/op",
            "extra": "73613014 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "73613014 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "73613014 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 240.2,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4732804 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 240.2,
            "unit": "ns/op",
            "extra": "4732804 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4732804 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4732804 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 96712,
            "unit": "ns/op\t   63936 B/op\t     948 allocs/op",
            "extra": "12295 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 96712,
            "unit": "ns/op",
            "extra": "12295 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63936,
            "unit": "B/op",
            "extra": "12295 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "12295 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 55808,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "21470 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 55808,
            "unit": "ns/op",
            "extra": "21470 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "21470 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "21470 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 252114,
            "unit": "ns/op\t   61296 B/op\t     718 allocs/op",
            "extra": "4318 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 252114,
            "unit": "ns/op",
            "extra": "4318 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61296,
            "unit": "B/op",
            "extra": "4318 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "4318 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 3949,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "299306 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 3949,
            "unit": "ns/op",
            "extra": "299306 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "299306 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "299306 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 26707,
            "unit": "ns/op\t    6371 B/op\t      85 allocs/op",
            "extra": "44872 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 26707,
            "unit": "ns/op",
            "extra": "44872 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6371,
            "unit": "B/op",
            "extra": "44872 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "44872 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 13224,
            "unit": "ns/op\t    4498 B/op\t      81 allocs/op",
            "extra": "96679 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 13224,
            "unit": "ns/op",
            "extra": "96679 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4498,
            "unit": "B/op",
            "extra": "96679 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "96679 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 72724,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "16864 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 72724,
            "unit": "ns/op",
            "extra": "16864 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "16864 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "16864 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 3897,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "284150 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 3897,
            "unit": "ns/op",
            "extra": "284150 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "284150 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "284150 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 17609,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "69189 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 17609,
            "unit": "ns/op",
            "extra": "69189 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "69189 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "69189 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1734,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "632190 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1734,
            "unit": "ns/op",
            "extra": "632190 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "632190 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "632190 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 500.7,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "2424544 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 500.7,
            "unit": "ns/op",
            "extra": "2424544 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "2424544 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2424544 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 9.242,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "130067444 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 9.242,
            "unit": "ns/op",
            "extra": "130067444 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "130067444 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "130067444 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 25288,
            "unit": "ns/op\t    1614 B/op\t      35 allocs/op",
            "extra": "45082 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 25288,
            "unit": "ns/op",
            "extra": "45082 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1614,
            "unit": "B/op",
            "extra": "45082 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "45082 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 9401,
            "unit": "ns/op\t     353 B/op\t       7 allocs/op",
            "extra": "126796 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 9401,
            "unit": "ns/op",
            "extra": "126796 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 353,
            "unit": "B/op",
            "extra": "126796 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "126796 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 2409,
            "unit": "ns/op\t     283 B/op\t       7 allocs/op",
            "extra": "504868 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2409,
            "unit": "ns/op",
            "extra": "504868 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 283,
            "unit": "B/op",
            "extra": "504868 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "504868 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 1660,
            "unit": "ns/op\t     336 B/op\t       7 allocs/op",
            "extra": "754978 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1660,
            "unit": "ns/op",
            "extra": "754978 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "754978 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "754978 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 925.7,
            "unit": "ns/op\t     281 B/op\t       7 allocs/op",
            "extra": "1289434 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 925.7,
            "unit": "ns/op",
            "extra": "1289434 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 281,
            "unit": "B/op",
            "extra": "1289434 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1289434 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 185633,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "5708 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 185633,
            "unit": "ns/op",
            "extra": "5708 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "5708 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "5708 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 244.2,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "4858989 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 244.2,
            "unit": "ns/op",
            "extra": "4858989 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "4858989 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "4858989 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "3ee73d7f16a0e83810d5ebe4481c136c0f4c0270",
          "message": "fix: stop answering success when a backend step failed\n\nErrors that were logged and dropped now abort the operation instead of\nreturning 200: a failed server query no longer skips the \"no configurations\nexist\" check before uninstalling, launch parameters and Reforger admins are\nnever served empty (a following save would have overwritten them), bulk mod\ndeletes and metadata fetches report the mods they could not handle, and a zip\nstream without every entry is left without its central directory so the client\nsees a broken download instead of a short one.\n\nBikey synchronisation now copies the new keys before removing the old ones and\nwrites them atomically, so an interrupted install leaves the previous key in\nplace instead of a mod marked FINISHED with no key in the server folder.\n\nThe server status endpoint answers with one shape for both states (alive flag\nincluded), start and restart keep a bounded deadline detached from the request,\nand internal failures log the detail while the response says only that\nsomething failed.",
          "timestamp": "2026-11-02T18:44:28+01:00",
          "tree_id": "8a0e440fb375941ef1909122b9a439c9358692cb",
          "url": "https://github.com/ramius86/btcservermanager/commit/3ee73d7f16a0e83810d5ebe4481c136c0f4c0270"
        },
        "date": 1793641558750,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 36308,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "32884 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 36308,
            "unit": "ns/op",
            "extra": "32884 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "32884 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "32884 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 34195,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "34944 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 34195,
            "unit": "ns/op",
            "extra": "34944 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "34944 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "34944 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 16.8,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "73147136 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 16.8,
            "unit": "ns/op",
            "extra": "73147136 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "73147136 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "73147136 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 229.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5292114 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 229.6,
            "unit": "ns/op",
            "extra": "5292114 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5292114 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5292114 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 103259,
            "unit": "ns/op\t   63936 B/op\t     948 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 103259,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63936,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 59534,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "20265 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 59534,
            "unit": "ns/op",
            "extra": "20265 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "20265 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "20265 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 276654,
            "unit": "ns/op\t   61343 B/op\t     718 allocs/op",
            "extra": "4112 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 276654,
            "unit": "ns/op",
            "extra": "4112 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61343,
            "unit": "B/op",
            "extra": "4112 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "4112 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 4130,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "260104 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 4130,
            "unit": "ns/op",
            "extra": "260104 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "260104 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "260104 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 28606,
            "unit": "ns/op\t    6370 B/op\t      85 allocs/op",
            "extra": "41370 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 28606,
            "unit": "ns/op",
            "extra": "41370 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6370,
            "unit": "B/op",
            "extra": "41370 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "41370 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 14333,
            "unit": "ns/op\t    4497 B/op\t      81 allocs/op",
            "extra": "85658 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 14333,
            "unit": "ns/op",
            "extra": "85658 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4497,
            "unit": "B/op",
            "extra": "85658 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "85658 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 76913,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "15478 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 76913,
            "unit": "ns/op",
            "extra": "15478 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "15478 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "15478 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 4173,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "280836 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 4173,
            "unit": "ns/op",
            "extra": "280836 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "280836 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "280836 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 19454,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "59983 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 19454,
            "unit": "ns/op",
            "extra": "59983 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "59983 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "59983 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1964,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "613706 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1964,
            "unit": "ns/op",
            "extra": "613706 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "613706 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "613706 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 568.9,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "2117419 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 568.9,
            "unit": "ns/op",
            "extra": "2117419 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "2117419 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2117419 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 9.9,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "121533448 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 9.9,
            "unit": "ns/op",
            "extra": "121533448 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "121533448 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "121533448 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 27154,
            "unit": "ns/op\t    1597 B/op\t      35 allocs/op",
            "extra": "41888 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 27154,
            "unit": "ns/op",
            "extra": "41888 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1597,
            "unit": "B/op",
            "extra": "41888 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "41888 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 10046,
            "unit": "ns/op\t     353 B/op\t       7 allocs/op",
            "extra": "117944 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 10046,
            "unit": "ns/op",
            "extra": "117944 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 353,
            "unit": "B/op",
            "extra": "117944 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "117944 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 2536,
            "unit": "ns/op\t     284 B/op\t       7 allocs/op",
            "extra": "491883 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2536,
            "unit": "ns/op",
            "extra": "491883 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 284,
            "unit": "B/op",
            "extra": "491883 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "491883 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 1788,
            "unit": "ns/op\t     337 B/op\t       7 allocs/op",
            "extra": "664293 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1788,
            "unit": "ns/op",
            "extra": "664293 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 337,
            "unit": "B/op",
            "extra": "664293 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "664293 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 973.2,
            "unit": "ns/op\t     283 B/op\t       7 allocs/op",
            "extra": "1233712 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 973.2,
            "unit": "ns/op",
            "extra": "1233712 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 283,
            "unit": "B/op",
            "extra": "1233712 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1233712 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 206946,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "5239 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 206946,
            "unit": "ns/op",
            "extra": "5239 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "5239 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "5239 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 265.8,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "4516335 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 265.8,
            "unit": "ns/op",
            "extra": "4516335 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "4516335 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "4516335 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "e1887823553d35cf754a1783f3044d27b94243e1",
          "message": "fix: keep websocket state and log reads coherent under load\n\nA full outbound buffer now evicts a stale event instead of disconnecting the\nclient, an initial snapshot is dropped when a live event for the same domain\nalready arrived, and GetActiveLogFiles reads instance info under the process\nlock",
          "timestamp": "2026-11-02T19:22:20+01:00",
          "tree_id": "8a15f75f7a0f5ecbdf1740419aac7144630d9835",
          "url": "https://github.com/ramius86/btcservermanager/commit/e1887823553d35cf754a1783f3044d27b94243e1"
        },
        "date": 1793643881067,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 34435,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "34239 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 34435,
            "unit": "ns/op",
            "extra": "34239 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "34239 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "34239 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 32822,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "36894 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 32822,
            "unit": "ns/op",
            "extra": "36894 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "36894 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "36894 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 14.35,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "77336877 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 14.35,
            "unit": "ns/op",
            "extra": "77336877 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "77336877 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "77336877 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 210.9,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5802466 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 210.9,
            "unit": "ns/op",
            "extra": "5802466 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5802466 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5802466 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 82855,
            "unit": "ns/op\t   63936 B/op\t     948 allocs/op",
            "extra": "14414 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 82855,
            "unit": "ns/op",
            "extra": "14414 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63936,
            "unit": "B/op",
            "extra": "14414 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "14414 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 44697,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "26893 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 44697,
            "unit": "ns/op",
            "extra": "26893 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "26893 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "26893 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 237269,
            "unit": "ns/op\t   61276 B/op\t     718 allocs/op",
            "extra": "4582 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 237269,
            "unit": "ns/op",
            "extra": "4582 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61276,
            "unit": "B/op",
            "extra": "4582 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "4582 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 3642,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "318104 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 3642,
            "unit": "ns/op",
            "extra": "318104 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "318104 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "318104 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 24446,
            "unit": "ns/op\t    6371 B/op\t      85 allocs/op",
            "extra": "48111 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 24446,
            "unit": "ns/op",
            "extra": "48111 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6371,
            "unit": "B/op",
            "extra": "48111 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "48111 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 11873,
            "unit": "ns/op\t    4497 B/op\t      81 allocs/op",
            "extra": "99722 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 11873,
            "unit": "ns/op",
            "extra": "99722 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4497,
            "unit": "B/op",
            "extra": "99722 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "99722 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 64771,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "20902 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 64771,
            "unit": "ns/op",
            "extra": "20902 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "20902 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "20902 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 3732,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "299672 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 3732,
            "unit": "ns/op",
            "extra": "299672 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "299672 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "299672 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 16102,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "74055 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 16102,
            "unit": "ns/op",
            "extra": "74055 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "74055 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "74055 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1433,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "826714 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1433,
            "unit": "ns/op",
            "extra": "826714 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "826714 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "826714 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 445,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "2670957 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 445,
            "unit": "ns/op",
            "extra": "2670957 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "2670957 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2670957 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 8.603,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "138646294 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 8.603,
            "unit": "ns/op",
            "extra": "138646294 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "138646294 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "138646294 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 20642,
            "unit": "ns/op\t    1613 B/op\t      35 allocs/op",
            "extra": "57754 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 20642,
            "unit": "ns/op",
            "extra": "57754 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1613,
            "unit": "B/op",
            "extra": "57754 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "57754 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 7659,
            "unit": "ns/op\t     353 B/op\t       7 allocs/op",
            "extra": "156018 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 7659,
            "unit": "ns/op",
            "extra": "156018 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 353,
            "unit": "B/op",
            "extra": "156018 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "156018 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 2002,
            "unit": "ns/op\t     283 B/op\t       7 allocs/op",
            "extra": "627061 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2002,
            "unit": "ns/op",
            "extra": "627061 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 283,
            "unit": "B/op",
            "extra": "627061 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "627061 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 1632,
            "unit": "ns/op\t     336 B/op\t       7 allocs/op",
            "extra": "713614 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1632,
            "unit": "ns/op",
            "extra": "713614 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "713614 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "713614 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 799.1,
            "unit": "ns/op\t     283 B/op\t       7 allocs/op",
            "extra": "1514803 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 799.1,
            "unit": "ns/op",
            "extra": "1514803 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 283,
            "unit": "B/op",
            "extra": "1514803 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1514803 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 167295,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "6505 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 167295,
            "unit": "ns/op",
            "extra": "6505 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "6505 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "6505 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 193,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "6234699 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 193,
            "unit": "ns/op",
            "extra": "6234699 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "6234699 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "6234699 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "982ecdfff5046ef2f8765eb6bb6471ef8939a315",
          "message": "fix: stop silently losing settings, log lines and config state\n\nA partial settings PUT decoded a missing qualificationNames as an empty\nlist and deleted every member qualification, dropped log lines vanished\nwithout a trace, and a config that was never generated was rendered as\nfile content. SteamCMD also no longer retries deterministic failures ten\ntimes, no longer probes login without a deadline, and fsyncs once per\nsecond instead of once per output line.",
          "timestamp": "2026-11-02T20:22:34+01:00",
          "tree_id": "15cac40231e46856701d2c2a4ea923e07edf9ea6",
          "url": "https://github.com/ramius86/btcservermanager/commit/982ecdfff5046ef2f8765eb6bb6471ef8939a315"
        },
        "date": 1793647790026,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 40414,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "29620 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 40414,
            "unit": "ns/op",
            "extra": "29620 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "29620 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "29620 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 37892,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "31632 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 37892,
            "unit": "ns/op",
            "extra": "31632 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "31632 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "31632 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 19.71,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "59408401 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 19.71,
            "unit": "ns/op",
            "extra": "59408401 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "59408401 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "59408401 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 289.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4150274 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 289.6,
            "unit": "ns/op",
            "extra": "4150274 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4150274 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4150274 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 112280,
            "unit": "ns/op\t   63937 B/op\t     948 allocs/op",
            "extra": "10674 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 112280,
            "unit": "ns/op",
            "extra": "10674 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63937,
            "unit": "B/op",
            "extra": "10674 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "10674 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 65737,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "19155 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 65737,
            "unit": "ns/op",
            "extra": "19155 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "19155 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "19155 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 303865,
            "unit": "ns/op\t   61286 B/op\t     718 allocs/op",
            "extra": "3612 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 303865,
            "unit": "ns/op",
            "extra": "3612 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61286,
            "unit": "B/op",
            "extra": "3612 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "3612 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 4680,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "246006 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 4680,
            "unit": "ns/op",
            "extra": "246006 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "246006 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "246006 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 33314,
            "unit": "ns/op\t    6370 B/op\t      85 allocs/op",
            "extra": "35841 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 33314,
            "unit": "ns/op",
            "extra": "35841 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6370,
            "unit": "B/op",
            "extra": "35841 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "35841 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 16470,
            "unit": "ns/op\t    4498 B/op\t      81 allocs/op",
            "extra": "69378 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 16470,
            "unit": "ns/op",
            "extra": "69378 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4498,
            "unit": "B/op",
            "extra": "69378 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "69378 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 75432,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "15868 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 75432,
            "unit": "ns/op",
            "extra": "15868 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "15868 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "15868 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 5096,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "223065 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 5096,
            "unit": "ns/op",
            "extra": "223065 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "223065 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "223065 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 21732,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "55066 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 21732,
            "unit": "ns/op",
            "extra": "55066 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "55066 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "55066 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1977,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "587431 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1977,
            "unit": "ns/op",
            "extra": "587431 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "587431 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "587431 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 633.5,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "1946457 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 633.5,
            "unit": "ns/op",
            "extra": "1946457 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "1946457 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1946457 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 10.65,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 10.65,
            "unit": "ns/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 26962,
            "unit": "ns/op\t    1596 B/op\t      35 allocs/op",
            "extra": "43882 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 26962,
            "unit": "ns/op",
            "extra": "43882 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1596,
            "unit": "B/op",
            "extra": "43882 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "43882 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 10012,
            "unit": "ns/op\t     352 B/op\t       7 allocs/op",
            "extra": "119450 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 10012,
            "unit": "ns/op",
            "extra": "119450 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "119450 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "119450 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 2733,
            "unit": "ns/op\t     287 B/op\t       7 allocs/op",
            "extra": "453264 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2733,
            "unit": "ns/op",
            "extra": "453264 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 287,
            "unit": "B/op",
            "extra": "453264 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "453264 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 2044,
            "unit": "ns/op\t     337 B/op\t       7 allocs/op",
            "extra": "596320 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2044,
            "unit": "ns/op",
            "extra": "596320 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 337,
            "unit": "B/op",
            "extra": "596320 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "596320 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 1122,
            "unit": "ns/op\t     282 B/op\t       7 allocs/op",
            "extra": "999079 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1122,
            "unit": "ns/op",
            "extra": "999079 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 282,
            "unit": "B/op",
            "extra": "999079 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "999079 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 210244,
            "unit": "ns/op\t   24001 B/op\t    1000 allocs/op",
            "extra": "5281 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 210244,
            "unit": "ns/op",
            "extra": "5281 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24001,
            "unit": "B/op",
            "extra": "5281 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "5281 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 247.8,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "4812657 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 247.8,
            "unit": "ns/op",
            "extra": "4812657 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "4812657 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "4812657 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "ed0f137888ef1d57191c274e308673e7beef5b93",
          "message": "fix: stop serialising server starts and swallowing mod sync failures\n\nStarting a server held a global lock for the whole spawn path, so a slow start blocked every other one and a cancelled request kept a goroutine queued on Lock(); the lock now covers only the duplicate/port decision, with an in-flight reservation so concurrent starts still cannot double-start or claim the same ports. UpdateAllMods refreshed metadata serially and discarded each error, so callers always saw success; it now runs four refreshes in flight and returns an aggregated ModUpdateError that the endpoint reports as {queued, failed, total}.",
          "timestamp": "2026-11-02T20:48:49+01:00",
          "tree_id": "9a8809bb3256b8085fe9a0fd3d1c6a98efc8ae42",
          "url": "https://github.com/ramius86/btcservermanager/commit/ed0f137888ef1d57191c274e308673e7beef5b93"
        },
        "date": 1793649153131,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 44167,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "27072 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 44167,
            "unit": "ns/op",
            "extra": "27072 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "27072 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "27072 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 42065,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "28774 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 42065,
            "unit": "ns/op",
            "extra": "28774 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "28774 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "28774 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 18.35,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "63335486 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 18.35,
            "unit": "ns/op",
            "extra": "63335486 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "63335486 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "63335486 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 269.1,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4493868 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 269.1,
            "unit": "ns/op",
            "extra": "4493868 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4493868 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4493868 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 105881,
            "unit": "ns/op\t   63937 B/op\t     948 allocs/op",
            "extra": "11305 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 105881,
            "unit": "ns/op",
            "extra": "11305 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63937,
            "unit": "B/op",
            "extra": "11305 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "11305 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 57381,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "20758 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 57381,
            "unit": "ns/op",
            "extra": "20758 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "20758 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "20758 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 297353,
            "unit": "ns/op\t   61293 B/op\t     718 allocs/op",
            "extra": "3673 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 297353,
            "unit": "ns/op",
            "extra": "3673 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61293,
            "unit": "B/op",
            "extra": "3673 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "3673 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 4646,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "246093 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 4646,
            "unit": "ns/op",
            "extra": "246093 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "246093 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "246093 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 31515,
            "unit": "ns/op\t    6371 B/op\t      85 allocs/op",
            "extra": "37592 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 31515,
            "unit": "ns/op",
            "extra": "37592 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6371,
            "unit": "B/op",
            "extra": "37592 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "37592 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 15230,
            "unit": "ns/op\t    4498 B/op\t      81 allocs/op",
            "extra": "78160 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 15230,
            "unit": "ns/op",
            "extra": "78160 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4498,
            "unit": "B/op",
            "extra": "78160 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "78160 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 74138,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "16371 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 74138,
            "unit": "ns/op",
            "extra": "16371 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "16371 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "16371 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 4745,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "249117 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 4745,
            "unit": "ns/op",
            "extra": "249117 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "249117 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "249117 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 20909,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "56955 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 20909,
            "unit": "ns/op",
            "extra": "56955 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "56955 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "56955 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1842,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "660248 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1842,
            "unit": "ns/op",
            "extra": "660248 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "660248 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "660248 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 573.5,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "2111307 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 573.5,
            "unit": "ns/op",
            "extra": "2111307 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "2111307 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2111307 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 10.95,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 10.95,
            "unit": "ns/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 26460,
            "unit": "ns/op\t    1611 B/op\t      35 allocs/op",
            "extra": "45577 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 26460,
            "unit": "ns/op",
            "extra": "45577 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1611,
            "unit": "B/op",
            "extra": "45577 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "45577 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 9856,
            "unit": "ns/op\t     352 B/op\t       7 allocs/op",
            "extra": "121785 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 9856,
            "unit": "ns/op",
            "extra": "121785 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "121785 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "121785 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 2567,
            "unit": "ns/op\t     285 B/op\t       7 allocs/op",
            "extra": "474780 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2567,
            "unit": "ns/op",
            "extra": "474780 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 285,
            "unit": "B/op",
            "extra": "474780 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "474780 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 2077,
            "unit": "ns/op\t     337 B/op\t       7 allocs/op",
            "extra": "584932 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2077,
            "unit": "ns/op",
            "extra": "584932 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 337,
            "unit": "B/op",
            "extra": "584932 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "584932 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 1063,
            "unit": "ns/op\t     286 B/op\t       7 allocs/op",
            "extra": "1146066 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1063,
            "unit": "ns/op",
            "extra": "1146066 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 286,
            "unit": "B/op",
            "extra": "1146066 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1146066 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 224315,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "5042 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 224315,
            "unit": "ns/op",
            "extra": "5042 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "5042 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "5042 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 266.4,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "4514232 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 266.4,
            "unit": "ns/op",
            "extra": "4514232 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "4514232 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "4514232 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "39a3465ce05a82372d119af8fda5e47a9ff34133",
          "message": "fix: follow the OS theme and drop config that hid real behaviour\n\nuseTheme read prefers-color-scheme once and wrote the resolved default to localStorage on mount, so a stored value always existed and an OS theme change never applied; it now listens and only an explicit toggle is stored. Also removes the subscribe frames subscribe() already sends, drops 'unsafe-eval' from the CSP, trims the trailing spaces that put a space in FASTDL_DOMAIN, locks the scheduler's workshopInterval write against its ticker, and deletes the Tailwind v3 config and the README rewrite in dev/build that Tailwind 4 and CI never needed.",
          "timestamp": "2026-11-03T11:44:28+01:00",
          "tree_id": "153f0fd891e61886346b6361dbd03ee319254bf8",
          "url": "https://github.com/ramius86/btcservermanager/commit/39a3465ce05a82372d119af8fda5e47a9ff34133"
        },
        "date": 1793702755927,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 31429,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "38599 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 31429,
            "unit": "ns/op",
            "extra": "38599 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "38599 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "38599 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 28976,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "41108 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 28976,
            "unit": "ns/op",
            "extra": "41108 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "41108 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "41108 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 15.73,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "76495690 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 15.73,
            "unit": "ns/op",
            "extra": "76495690 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "76495690 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "76495690 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 212,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5641518 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 212,
            "unit": "ns/op",
            "extra": "5641518 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5641518 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5641518 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 94520,
            "unit": "ns/op\t   63936 B/op\t     948 allocs/op",
            "extra": "12494 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 94520,
            "unit": "ns/op",
            "extra": "12494 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63936,
            "unit": "B/op",
            "extra": "12494 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "12494 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 51196,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "23323 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 51196,
            "unit": "ns/op",
            "extra": "23323 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "23323 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "23323 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 228943,
            "unit": "ns/op\t   61307 B/op\t     718 allocs/op",
            "extra": "4806 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 228943,
            "unit": "ns/op",
            "extra": "4806 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61307,
            "unit": "B/op",
            "extra": "4806 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "4806 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 3543,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "320262 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 3543,
            "unit": "ns/op",
            "extra": "320262 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "320262 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "320262 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 24186,
            "unit": "ns/op\t    6371 B/op\t      85 allocs/op",
            "extra": "49306 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 24186,
            "unit": "ns/op",
            "extra": "49306 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6371,
            "unit": "B/op",
            "extra": "49306 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "49306 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 11768,
            "unit": "ns/op\t    4498 B/op\t      81 allocs/op",
            "extra": "102648 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 11768,
            "unit": "ns/op",
            "extra": "102648 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4498,
            "unit": "B/op",
            "extra": "102648 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "102648 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 68453,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "17516 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 68453,
            "unit": "ns/op",
            "extra": "17516 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "17516 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "17516 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 3498,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "337087 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 3498,
            "unit": "ns/op",
            "extra": "337087 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "337087 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "337087 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 16374,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "73378 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 16374,
            "unit": "ns/op",
            "extra": "73378 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "73378 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "73378 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1700,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "714831 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1700,
            "unit": "ns/op",
            "extra": "714831 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "714831 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "714831 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 479.7,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "2499784 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 479.7,
            "unit": "ns/op",
            "extra": "2499784 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "2499784 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2499784 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 8.407,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "142679764 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 8.407,
            "unit": "ns/op",
            "extra": "142679764 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "142679764 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "142679764 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 22659,
            "unit": "ns/op\t    1599 B/op\t      35 allocs/op",
            "extra": "52467 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 22659,
            "unit": "ns/op",
            "extra": "52467 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1599,
            "unit": "B/op",
            "extra": "52467 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "52467 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 8552,
            "unit": "ns/op\t     353 B/op\t       7 allocs/op",
            "extra": "139263 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 8552,
            "unit": "ns/op",
            "extra": "139263 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 353,
            "unit": "B/op",
            "extra": "139263 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "139263 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 2164,
            "unit": "ns/op\t     280 B/op\t       7 allocs/op",
            "extra": "536335 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2164,
            "unit": "ns/op",
            "extra": "536335 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 280,
            "unit": "B/op",
            "extra": "536335 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "536335 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 1523,
            "unit": "ns/op\t     337 B/op\t       7 allocs/op",
            "extra": "797276 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1523,
            "unit": "ns/op",
            "extra": "797276 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 337,
            "unit": "B/op",
            "extra": "797276 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "797276 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 828.3,
            "unit": "ns/op\t     285 B/op\t       7 allocs/op",
            "extra": "1458254 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 828.3,
            "unit": "ns/op",
            "extra": "1458254 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 285,
            "unit": "B/op",
            "extra": "1458254 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1458254 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 180391,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "6224 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 180391,
            "unit": "ns/op",
            "extra": "6224 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "6224 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "6224 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 230.3,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "5061882 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 230.3,
            "unit": "ns/op",
            "extra": "5061882 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5061882 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "5061882 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "7d1eafb0939ab686cc0c1ab9a08b3ba402d5493f",
          "message": "fix: refuse a start on a full volume and clear crash leftovers at boot\n\nA start on a full disk reserved its ports and then failed halfway through the\nspawn, and the dry-run profiles and extraction directories that a crash leaves\nbehind were never cleaned because they are removed with defer. The process\nmanager now asks the dashboard's own statfs before reserving anything and the\nhandlers answer 507, while startup removes those leftovers and keeps only temp\nentries young enough to belong to a concurrent run.",
          "timestamp": "2026-11-03T12:05:52+01:00",
          "tree_id": "45537359ee41016bfd883e462178efdd874ed17a",
          "url": "https://github.com/ramius86/btcservermanager/commit/7d1eafb0939ab686cc0c1ab9a08b3ba402d5493f"
        },
        "date": 1793704162203,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 36353,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "32931 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 36353,
            "unit": "ns/op",
            "extra": "32931 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "32931 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "32931 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 34035,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "35193 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 34035,
            "unit": "ns/op",
            "extra": "35193 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "35193 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "35193 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 17.78,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "67740640 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 17.78,
            "unit": "ns/op",
            "extra": "67740640 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "67740640 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "67740640 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 268.5,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4472434 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 268.5,
            "unit": "ns/op",
            "extra": "4472434 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4472434 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4472434 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 105624,
            "unit": "ns/op\t   63936 B/op\t     948 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 105624,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63936,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 60024,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "19945 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 60024,
            "unit": "ns/op",
            "extra": "19945 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "19945 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "19945 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 272424,
            "unit": "ns/op\t   61327 B/op\t     718 allocs/op",
            "extra": "4392 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 272424,
            "unit": "ns/op",
            "extra": "4392 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61327,
            "unit": "B/op",
            "extra": "4392 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "4392 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 4115,
            "unit": "ns/op\t     504 B/op\t       9 allocs/op",
            "extra": "284085 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 4115,
            "unit": "ns/op",
            "extra": "284085 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 504,
            "unit": "B/op",
            "extra": "284085 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "284085 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 28103,
            "unit": "ns/op\t    6370 B/op\t      85 allocs/op",
            "extra": "42314 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 28103,
            "unit": "ns/op",
            "extra": "42314 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6370,
            "unit": "B/op",
            "extra": "42314 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "42314 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 13895,
            "unit": "ns/op\t    4497 B/op\t      81 allocs/op",
            "extra": "87658 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 13895,
            "unit": "ns/op",
            "extra": "87658 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4497,
            "unit": "B/op",
            "extra": "87658 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "87658 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 77654,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "15351 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 77654,
            "unit": "ns/op",
            "extra": "15351 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "15351 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "15351 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 4138,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "285694 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 4138,
            "unit": "ns/op",
            "extra": "285694 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "285694 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "285694 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 19444,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "60946 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 19444,
            "unit": "ns/op",
            "extra": "60946 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "60946 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "60946 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1890,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "613960 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1890,
            "unit": "ns/op",
            "extra": "613960 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "613960 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "613960 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 553.6,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "2169300 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 553.6,
            "unit": "ns/op",
            "extra": "2169300 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "2169300 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2169300 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 10.02,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 10.02,
            "unit": "ns/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 27424,
            "unit": "ns/op\t    1601 B/op\t      35 allocs/op",
            "extra": "40491 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 27424,
            "unit": "ns/op",
            "extra": "40491 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1601,
            "unit": "B/op",
            "extra": "40491 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "40491 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 10011,
            "unit": "ns/op\t     352 B/op\t       7 allocs/op",
            "extra": "118444 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 10011,
            "unit": "ns/op",
            "extra": "118444 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "118444 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "118444 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 2530,
            "unit": "ns/op\t     285 B/op\t       7 allocs/op",
            "extra": "481647 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2530,
            "unit": "ns/op",
            "extra": "481647 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 285,
            "unit": "B/op",
            "extra": "481647 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "481647 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 1792,
            "unit": "ns/op\t     337 B/op\t       7 allocs/op",
            "extra": "654868 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1792,
            "unit": "ns/op",
            "extra": "654868 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 337,
            "unit": "B/op",
            "extra": "654868 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "654868 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 991.2,
            "unit": "ns/op\t     283 B/op\t       7 allocs/op",
            "extra": "1216702 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 991.2,
            "unit": "ns/op",
            "extra": "1216702 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 283,
            "unit": "B/op",
            "extra": "1216702 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1216702 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 211346,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "5307 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 211346,
            "unit": "ns/op",
            "extra": "5307 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "5307 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "5307 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 271.4,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "4423322 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 271.4,
            "unit": "ns/op",
            "extra": "4423322 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "4423322 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "4423322 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "da095eec37e5ea9f6956d5a9c5946b446a7cde79",
          "message": "fix: report real CPU usage, skip idle system broadcasts and unify downloads\n\nCPU usage was the load average divided by the core count, which is not CPU\nusage and can exceed 100% inside a container; it is now the busy share of two\n/proc/stat samples. The metrics ticker stops rebuilding system info when no\ndashboard is subscribed, downloads go through one helper that checks the HTTP\nstatus and takes the filename from the response instead of opening an empty\ntab, and deleting several files reports which ones failed instead of stopping\nat the first error.",
          "timestamp": "2026-11-03T16:03:12+01:00",
          "tree_id": "6ddc36fbe288344534bf57b4db9a90303559837c",
          "url": "https://github.com/ramius86/btcservermanager/commit/da095eec37e5ea9f6956d5a9c5946b446a7cde79"
        },
        "date": 1793718462989,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 34221,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "34828 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 34221,
            "unit": "ns/op",
            "extra": "34828 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "34828 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "34828 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 32342,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "36859 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 32342,
            "unit": "ns/op",
            "extra": "36859 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "36859 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "36859 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 15.06,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "76777200 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 15.06,
            "unit": "ns/op",
            "extra": "76777200 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "76777200 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "76777200 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 212.7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5675744 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 212.7,
            "unit": "ns/op",
            "extra": "5675744 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5675744 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5675744 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 82530,
            "unit": "ns/op\t   63936 B/op\t     948 allocs/op",
            "extra": "14497 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 82530,
            "unit": "ns/op",
            "extra": "14497 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63936,
            "unit": "B/op",
            "extra": "14497 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "14497 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 44522,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "26734 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 44522,
            "unit": "ns/op",
            "extra": "26734 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "26734 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "26734 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 238403,
            "unit": "ns/op\t   61237 B/op\t     718 allocs/op",
            "extra": "4821 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 238403,
            "unit": "ns/op",
            "extra": "4821 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61237,
            "unit": "B/op",
            "extra": "4821 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "4821 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 3611,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "326470 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 3611,
            "unit": "ns/op",
            "extra": "326470 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "326470 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "326470 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 24275,
            "unit": "ns/op\t    6370 B/op\t      85 allocs/op",
            "extra": "48997 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 24275,
            "unit": "ns/op",
            "extra": "48997 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6370,
            "unit": "B/op",
            "extra": "48997 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "48997 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 11753,
            "unit": "ns/op\t    4498 B/op\t      81 allocs/op",
            "extra": "100726 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 11753,
            "unit": "ns/op",
            "extra": "100726 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4498,
            "unit": "B/op",
            "extra": "100726 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "100726 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 56096,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "21133 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 56096,
            "unit": "ns/op",
            "extra": "21133 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "21133 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "21133 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 3694,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "320617 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 3694,
            "unit": "ns/op",
            "extra": "320617 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "320617 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "320617 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 15933,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "75390 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 15933,
            "unit": "ns/op",
            "extra": "75390 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "75390 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "75390 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1441,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "837177 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1441,
            "unit": "ns/op",
            "extra": "837177 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "837177 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "837177 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 447.3,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "2680024 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 447.3,
            "unit": "ns/op",
            "extra": "2680024 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "2680024 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2680024 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 8.539,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "140148477 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 8.539,
            "unit": "ns/op",
            "extra": "140148477 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "140148477 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "140148477 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 20703,
            "unit": "ns/op\t    1611 B/op\t      35 allocs/op",
            "extra": "57908 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 20703,
            "unit": "ns/op",
            "extra": "57908 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1611,
            "unit": "B/op",
            "extra": "57908 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "57908 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 7725,
            "unit": "ns/op\t     353 B/op\t       7 allocs/op",
            "extra": "154983 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 7725,
            "unit": "ns/op",
            "extra": "154983 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 353,
            "unit": "B/op",
            "extra": "154983 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "154983 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 1999,
            "unit": "ns/op\t     283 B/op\t       7 allocs/op",
            "extra": "624572 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1999,
            "unit": "ns/op",
            "extra": "624572 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 283,
            "unit": "B/op",
            "extra": "624572 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "624572 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 1615,
            "unit": "ns/op\t     337 B/op\t       7 allocs/op",
            "extra": "750679 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1615,
            "unit": "ns/op",
            "extra": "750679 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 337,
            "unit": "B/op",
            "extra": "750679 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "750679 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 819.8,
            "unit": "ns/op\t     285 B/op\t       7 allocs/op",
            "extra": "1464868 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 819.8,
            "unit": "ns/op",
            "extra": "1464868 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 285,
            "unit": "B/op",
            "extra": "1464868 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1464868 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 174220,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "6547 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 174220,
            "unit": "ns/op",
            "extra": "6547 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "6547 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "6547 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 205.9,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "5864487 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 205.9,
            "unit": "ns/op",
            "extra": "5864487 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5864487 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "5864487 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "59932ef9f0b0bd83d24596ed594ecef5cf530130",
          "message": "fix: align the CPU percentage contract, cover roster assignment logic and cancel Discord work on shutdown\n\nThe backend reports cpu_usage as a 0-100 percentage, so the dashboard must not scale it again. The roster helpers moved into rosterUtils so their reconciliation and filtering edge cases are tested, and the Discord service now cancels background calls before closing the session.",
          "timestamp": "2026-11-03T16:32:42+01:00",
          "tree_id": "9075db0ac0a39b1911569976fd989f6c2958f0b8",
          "url": "https://github.com/ramius86/btcservermanager/commit/59932ef9f0b0bd83d24596ed594ecef5cf530130"
        },
        "date": 1793720127340,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 40396,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "29469 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 40396,
            "unit": "ns/op",
            "extra": "29469 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "29469 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "29469 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 37902,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "31567 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 37902,
            "unit": "ns/op",
            "extra": "31567 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "31567 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "31567 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 20.7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "55116867 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 20.7,
            "unit": "ns/op",
            "extra": "55116867 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "55116867 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "55116867 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 290.2,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4170346 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 290.2,
            "unit": "ns/op",
            "extra": "4170346 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4170346 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4170346 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 112579,
            "unit": "ns/op\t   63937 B/op\t     948 allocs/op",
            "extra": "10660 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 112579,
            "unit": "ns/op",
            "extra": "10660 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63937,
            "unit": "B/op",
            "extra": "10660 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "10660 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 61092,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "19633 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 61092,
            "unit": "ns/op",
            "extra": "19633 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "19633 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "19633 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 305422,
            "unit": "ns/op\t   61358 B/op\t     718 allocs/op",
            "extra": "3753 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 305422,
            "unit": "ns/op",
            "extra": "3753 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61358,
            "unit": "B/op",
            "extra": "3753 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "3753 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 4707,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "246294 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 4707,
            "unit": "ns/op",
            "extra": "246294 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "246294 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "246294 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 33916,
            "unit": "ns/op\t    6371 B/op\t      85 allocs/op",
            "extra": "34946 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 33916,
            "unit": "ns/op",
            "extra": "34946 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6371,
            "unit": "B/op",
            "extra": "34946 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "34946 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 16463,
            "unit": "ns/op\t    4498 B/op\t      81 allocs/op",
            "extra": "72660 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 16463,
            "unit": "ns/op",
            "extra": "72660 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4498,
            "unit": "B/op",
            "extra": "72660 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "72660 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 75046,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "15794 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 75046,
            "unit": "ns/op",
            "extra": "15794 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "15794 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "15794 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 5114,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "227614 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 5114,
            "unit": "ns/op",
            "extra": "227614 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "227614 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "227614 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 22306,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "55546 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 22306,
            "unit": "ns/op",
            "extra": "55546 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "55546 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "55546 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1944,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "607549 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1944,
            "unit": "ns/op",
            "extra": "607549 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "607549 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "607549 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 608.6,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "1966419 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 608.6,
            "unit": "ns/op",
            "extra": "1966419 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "1966419 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1966419 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 10.63,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 10.63,
            "unit": "ns/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 27091,
            "unit": "ns/op\t    1612 B/op\t      35 allocs/op",
            "extra": "44085 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 27091,
            "unit": "ns/op",
            "extra": "44085 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1612,
            "unit": "B/op",
            "extra": "44085 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "44085 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 10030,
            "unit": "ns/op\t     353 B/op\t       7 allocs/op",
            "extra": "119588 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 10030,
            "unit": "ns/op",
            "extra": "119588 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 353,
            "unit": "B/op",
            "extra": "119588 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "119588 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 2732,
            "unit": "ns/op\t     288 B/op\t       7 allocs/op",
            "extra": "448297 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2732,
            "unit": "ns/op",
            "extra": "448297 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 288,
            "unit": "B/op",
            "extra": "448297 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "448297 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 2044,
            "unit": "ns/op\t     337 B/op\t       7 allocs/op",
            "extra": "601363 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2044,
            "unit": "ns/op",
            "extra": "601363 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 337,
            "unit": "B/op",
            "extra": "601363 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "601363 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 1141,
            "unit": "ns/op\t     282 B/op\t       7 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1141,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 282,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 207165,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "5391 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 207165,
            "unit": "ns/op",
            "extra": "5391 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "5391 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "5391 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 260.1,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "4606393 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 260.1,
            "unit": "ns/op",
            "extra": "4606393 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "4606393 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "4606393 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "107a19ff3e51b0c78cd225df09f90aa8dcf91d90",
          "message": "fix: stop game servers in parallel and detach the stop request from its context\n\nA sequential shutdown cost up to 30s per instance, so two running servers were\nenough for docker to SIGKILL the container mid-write; the servers are now\nstopped in parallel over one shared budget and the compose grace period covers\nit. The stop handler also passed the request context, which turned a page\nreload into an immediate SIGKILL escalation instead of a graceful stop.\n\nAlong the way: count a FastDL start only once the listener exists (a failed\nmkdir leaked the counter, so the listener was never stopped again) and capture\nthe server instead of racing on the field, derive the .stats.log path from the\nfile extension like the writer already does, make the SteamCMD Stop methods\nidempotent, and URL-encode the scenario name on delete.",
          "timestamp": "2026-11-03T17:04:13+01:00",
          "tree_id": "64f3ecb2ee77affd4047afac35431404be49a1ca",
          "url": "https://github.com/ramius86/btcservermanager/commit/107a19ff3e51b0c78cd225df09f90aa8dcf91d90"
        },
        "date": 1793721947039,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 44106,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "27121 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 44106,
            "unit": "ns/op",
            "extra": "27121 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "27121 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "27121 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 41680,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "28737 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 41680,
            "unit": "ns/op",
            "extra": "28737 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "28737 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "28737 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 19.07,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "60896521 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 19.07,
            "unit": "ns/op",
            "extra": "60896521 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "60896521 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "60896521 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 260.7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4618520 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 260.7,
            "unit": "ns/op",
            "extra": "4618520 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4618520 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4618520 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 105291,
            "unit": "ns/op\t   63936 B/op\t     948 allocs/op",
            "extra": "11391 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 105291,
            "unit": "ns/op",
            "extra": "11391 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63936,
            "unit": "B/op",
            "extra": "11391 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "11391 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 62838,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "20614 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 62838,
            "unit": "ns/op",
            "extra": "20614 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "20614 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "20614 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 296838,
            "unit": "ns/op\t   61270 B/op\t     718 allocs/op",
            "extra": "3727 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 296838,
            "unit": "ns/op",
            "extra": "3727 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61270,
            "unit": "B/op",
            "extra": "3727 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "3727 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 4685,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "253018 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 4685,
            "unit": "ns/op",
            "extra": "253018 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "253018 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "253018 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 31026,
            "unit": "ns/op\t    6371 B/op\t      85 allocs/op",
            "extra": "38253 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 31026,
            "unit": "ns/op",
            "extra": "38253 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6371,
            "unit": "B/op",
            "extra": "38253 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "38253 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 15283,
            "unit": "ns/op\t    4497 B/op\t      81 allocs/op",
            "extra": "77978 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 15283,
            "unit": "ns/op",
            "extra": "77978 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4497,
            "unit": "B/op",
            "extra": "77978 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "77978 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 77247,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "15474 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 77247,
            "unit": "ns/op",
            "extra": "15474 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "15474 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "15474 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 4741,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "244687 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 4741,
            "unit": "ns/op",
            "extra": "244687 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "244687 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "244687 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 20575,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "58320 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 20575,
            "unit": "ns/op",
            "extra": "58320 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "58320 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "58320 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1842,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "646442 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1842,
            "unit": "ns/op",
            "extra": "646442 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "646442 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "646442 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 586.6,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "1987538 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 586.6,
            "unit": "ns/op",
            "extra": "1987538 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "1987538 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1987538 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 10.97,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 10.97,
            "unit": "ns/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 26725,
            "unit": "ns/op\t    1610 B/op\t      35 allocs/op",
            "extra": "45114 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 26725,
            "unit": "ns/op",
            "extra": "45114 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1610,
            "unit": "B/op",
            "extra": "45114 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "45114 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 9819,
            "unit": "ns/op\t     352 B/op\t       7 allocs/op",
            "extra": "119838 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 9819,
            "unit": "ns/op",
            "extra": "119838 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "119838 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "119838 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 2629,
            "unit": "ns/op\t     284 B/op\t       7 allocs/op",
            "extra": "486427 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2629,
            "unit": "ns/op",
            "extra": "486427 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 284,
            "unit": "B/op",
            "extra": "486427 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "486427 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 2052,
            "unit": "ns/op\t     336 B/op\t       7 allocs/op",
            "extra": "558166 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2052,
            "unit": "ns/op",
            "extra": "558166 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "558166 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "558166 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 1063,
            "unit": "ns/op\t     282 B/op\t       7 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1063,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 282,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 223143,
            "unit": "ns/op\t   24001 B/op\t    1000 allocs/op",
            "extra": "4927 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 223143,
            "unit": "ns/op",
            "extra": "4927 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24001,
            "unit": "B/op",
            "extra": "4927 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "4927 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 262.8,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "4554039 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 262.8,
            "unit": "ns/op",
            "extra": "4554039 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "4554039 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "4554039 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3204653+ramius86@users.noreply.github.com",
            "name": "ramius86",
            "username": "ramius86"
          },
          "committer": {
            "email": "3204653+ramius86@users.noreply.github.com",
            "name": "ramius86",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "bc190719178e736af1564d220f3a2eb24336a615",
          "message": "  fix: keep manager secrets out of the game server environment\n\n  Child processes were created without cmd.Env, so Go made them inherit\n  the manager's entire environment: tokens such as SECRET_KEY,\n  CF_API_TOKEN, STEAM_API_KEY and DISCORD_BOT_TOKEN ended up inside the\n  minidumps Arma sends to Bohemia Interactive. Pass an explicit allowlist\n  instead, with GAME_ENV_PASSTHROUGH as an escape hatch.",
          "timestamp": "2026-11-04T22:51:29Z",
          "tree_id": "5ad2f4d19f4860d422fa291c345e3c0961e3cbcb",
          "url": "https://github.com/ramius86/btcservermanager/commit/bc190719178e736af1564d220f3a2eb24336a615"
        },
        "date": 1793876520367,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 34349,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "34731 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 34349,
            "unit": "ns/op",
            "extra": "34731 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "34731 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "34731 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 32503,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "36850 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 32503,
            "unit": "ns/op",
            "extra": "36850 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "36850 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "36850 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 14.51,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "77006499 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 14.51,
            "unit": "ns/op",
            "extra": "77006499 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "77006499 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "77006499 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 228.2,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5286127 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 228.2,
            "unit": "ns/op",
            "extra": "5286127 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5286127 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5286127 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 82872,
            "unit": "ns/op\t   63936 B/op\t     948 allocs/op",
            "extra": "14432 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 82872,
            "unit": "ns/op",
            "extra": "14432 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63936,
            "unit": "B/op",
            "extra": "14432 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "14432 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 44576,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "26816 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 44576,
            "unit": "ns/op",
            "extra": "26816 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "26816 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "26816 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 229140,
            "unit": "ns/op\t   61214 B/op\t     718 allocs/op",
            "extra": "4804 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 229140,
            "unit": "ns/op",
            "extra": "4804 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61214,
            "unit": "B/op",
            "extra": "4804 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "4804 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 3588,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "326109 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 3588,
            "unit": "ns/op",
            "extra": "326109 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "326109 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "326109 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 24176,
            "unit": "ns/op\t    6370 B/op\t      85 allocs/op",
            "extra": "48873 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 24176,
            "unit": "ns/op",
            "extra": "48873 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6370,
            "unit": "B/op",
            "extra": "48873 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "48873 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 11949,
            "unit": "ns/op\t    4498 B/op\t      81 allocs/op",
            "extra": "100185 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 11949,
            "unit": "ns/op",
            "extra": "100185 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4498,
            "unit": "B/op",
            "extra": "100185 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "100185 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 64952,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "21140 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 64952,
            "unit": "ns/op",
            "extra": "21140 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "21140 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "21140 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 3740,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "313934 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 3740,
            "unit": "ns/op",
            "extra": "313934 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "313934 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "313934 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 15909,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "74193 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 15909,
            "unit": "ns/op",
            "extra": "74193 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "74193 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "74193 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1472,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "830668 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1472,
            "unit": "ns/op",
            "extra": "830668 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "830668 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "830668 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 444.9,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "2690343 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 444.9,
            "unit": "ns/op",
            "extra": "2690343 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "2690343 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2690343 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 8.494,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "141233962 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 8.494,
            "unit": "ns/op",
            "extra": "141233962 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "141233962 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "141233962 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 20747,
            "unit": "ns/op\t    1613 B/op\t      35 allocs/op",
            "extra": "57652 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 20747,
            "unit": "ns/op",
            "extra": "57652 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1613,
            "unit": "B/op",
            "extra": "57652 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "57652 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 7693,
            "unit": "ns/op\t     353 B/op\t       7 allocs/op",
            "extra": "157010 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 7693,
            "unit": "ns/op",
            "extra": "157010 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 353,
            "unit": "B/op",
            "extra": "157010 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "157010 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 1991,
            "unit": "ns/op\t     283 B/op\t       7 allocs/op",
            "extra": "619119 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1991,
            "unit": "ns/op",
            "extra": "619119 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 283,
            "unit": "B/op",
            "extra": "619119 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "619119 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 1637,
            "unit": "ns/op\t     337 B/op\t       7 allocs/op",
            "extra": "706220 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1637,
            "unit": "ns/op",
            "extra": "706220 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 337,
            "unit": "B/op",
            "extra": "706220 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "706220 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 822.3,
            "unit": "ns/op\t     284 B/op\t       7 allocs/op",
            "extra": "1478054 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 822.3,
            "unit": "ns/op",
            "extra": "1478054 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 284,
            "unit": "B/op",
            "extra": "1478054 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1478054 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 173714,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "6489 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 173714,
            "unit": "ns/op",
            "extra": "6489 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "6489 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "6489 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 208.2,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "5575310 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 208.2,
            "unit": "ns/op",
            "extra": "5575310 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5575310 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "5575310 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3204653+ramius86@users.noreply.github.com",
            "name": "ramius86",
            "username": "ramius86"
          },
          "committer": {
            "email": "3204653+ramius86@users.noreply.github.com",
            "name": "ramius86",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "82d83bfc1b00c7db91ac796f623e3b1e9a511ba3",
          "message": "fix(steamcmd): stop failing successful installs on bootstrap noise\n\nSteamCMD prints `ILocalize::AddFile() failed to load file\n\"public/steambootstrapper_english.txt\"` on every Linux start. Since the\nresult scan started matching \"failed\" case-insensitively, that harmless\nwarning marked every completed install and update as a generic error: the\ninstallation stayed INSTALLATION_IN_PROGRESS with stale progress, Last\nUpdated never moved and the dashboard kept showing \"Installing... 0%\".\n\nSkip the known-benign diagnostic lines when looking for failure markers and\nignore the terminal \"Update state (0x0) unknown, progress: 0.00 (0 / 0)\"\nline that dropped the bar back to 0% right before the Success line. A verify\nrun that prints \"already up to date\" now reaches FINISHED too, instead of\nleaving a stale progress entry behind, and the dashboard refetches the\ninstallation record when a job ends so the card no longer sticks on the\nstate written when the job started.",
          "timestamp": "2026-11-05T11:57:50Z",
          "tree_id": "1e4c4d352cf8525426870e4acbad2f457ea45f91",
          "url": "https://github.com/ramius86/btcservermanager/commit/82d83bfc1b00c7db91ac796f623e3b1e9a511ba3"
        },
        "date": 1793879954471,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 34625,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "34414 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 34625,
            "unit": "ns/op",
            "extra": "34414 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "34414 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "34414 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 32676,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "36288 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 32676,
            "unit": "ns/op",
            "extra": "36288 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "36288 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "36288 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 14.77,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "80152390 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 14.77,
            "unit": "ns/op",
            "extra": "80152390 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "80152390 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "80152390 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 222.7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "5402770 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 222.7,
            "unit": "ns/op",
            "extra": "5402770 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "5402770 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "5402770 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 83860,
            "unit": "ns/op\t   63936 B/op\t     948 allocs/op",
            "extra": "14274 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 83860,
            "unit": "ns/op",
            "extra": "14274 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63936,
            "unit": "B/op",
            "extra": "14274 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "14274 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 46003,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "26403 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 46003,
            "unit": "ns/op",
            "extra": "26403 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "26403 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "26403 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 236165,
            "unit": "ns/op\t   61287 B/op\t     718 allocs/op",
            "extra": "4506 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 236165,
            "unit": "ns/op",
            "extra": "4506 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61287,
            "unit": "B/op",
            "extra": "4506 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "4506 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 3691,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "322682 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 3691,
            "unit": "ns/op",
            "extra": "322682 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "322682 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "322682 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 24936,
            "unit": "ns/op\t    6371 B/op\t      85 allocs/op",
            "extra": "47901 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 24936,
            "unit": "ns/op",
            "extra": "47901 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6371,
            "unit": "B/op",
            "extra": "47901 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "47901 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 12041,
            "unit": "ns/op\t    4497 B/op\t      81 allocs/op",
            "extra": "97785 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 12041,
            "unit": "ns/op",
            "extra": "97785 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4497,
            "unit": "B/op",
            "extra": "97785 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "97785 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 57308,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "20810 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 57308,
            "unit": "ns/op",
            "extra": "20810 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "20810 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "20810 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 3732,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "312694 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 3732,
            "unit": "ns/op",
            "extra": "312694 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "312694 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "312694 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 15940,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "75795 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 15940,
            "unit": "ns/op",
            "extra": "75795 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "75795 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "75795 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1434,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "832608 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1434,
            "unit": "ns/op",
            "extra": "832608 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "832608 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "832608 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 444.9,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "2691432 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 444.9,
            "unit": "ns/op",
            "extra": "2691432 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "2691432 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2691432 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 8.496,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "141098936 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 8.496,
            "unit": "ns/op",
            "extra": "141098936 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "141098936 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "141098936 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 20810,
            "unit": "ns/op\t    1613 B/op\t      35 allocs/op",
            "extra": "57634 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 20810,
            "unit": "ns/op",
            "extra": "57634 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1613,
            "unit": "B/op",
            "extra": "57634 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 35,
            "unit": "allocs/op",
            "extra": "57634 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 7745,
            "unit": "ns/op\t     352 B/op\t       7 allocs/op",
            "extra": "156278 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 7745,
            "unit": "ns/op",
            "extra": "156278 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "156278 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "156278 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 1994,
            "unit": "ns/op\t     283 B/op\t       7 allocs/op",
            "extra": "623694 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1994,
            "unit": "ns/op",
            "extra": "623694 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 283,
            "unit": "B/op",
            "extra": "623694 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "623694 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 1605,
            "unit": "ns/op\t     336 B/op\t       7 allocs/op",
            "extra": "752088 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1605,
            "unit": "ns/op",
            "extra": "752088 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 336,
            "unit": "B/op",
            "extra": "752088 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "752088 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 831.9,
            "unit": "ns/op\t     285 B/op\t       7 allocs/op",
            "extra": "1462209 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 831.9,
            "unit": "ns/op",
            "extra": "1462209 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 285,
            "unit": "B/op",
            "extra": "1462209 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1462209 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 172679,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "6319 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 172679,
            "unit": "ns/op",
            "extra": "6319 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "6319 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "6319 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 207.9,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "5620021 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 207.9,
            "unit": "ns/op",
            "extra": "5620021 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5620021 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "5620021 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3204653+ramius86@users.noreply.github.com",
            "name": "ramius86",
            "username": "ramius86"
          },
          "committer": {
            "email": "3204653+ramius86@users.noreply.github.com",
            "name": "ramius86",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "d0e2792137761e2cdd5bfb30d7c83b3ef4b76fd5",
          "message": "fix(steamcmd): stop failing successful installs on convar echoes\n\nSteamCMD echoes every convar it applies, including\n`Steam>\"@ShutdownOnFailedCommand\" = \"1\"`. The name contains \"failed\", so the\ncase-insensitive scan failed every install and update, retried the whole 5.4 GB\nverify and left the installation on ERROR after \"Success! App ... fully\ninstalled.\". Real failures such as ERROR!, state 0x202 and FAILED (Invalid\nPassword) are still detected.\n\nAlong the way: match the HTTP retry codes with word boundaries (a byte count\nlike 5049971015 looked like a transient 504), ignore the bootstrapper's own\nself-update progress instead of painting it on the server card, and persist\nSteamCMD's cache at /home/steam/.local/share/Steam so it stops downloading\n41 MB on every container restart.",
          "timestamp": "2026-11-05T12:17:55Z",
          "tree_id": "7254f5ff76a561c5aa3778b007b60ca5cd1aec2c",
          "url": "https://github.com/ramius86/btcservermanager/commit/d0e2792137761e2cdd5bfb30d7c83b3ef4b76fd5"
        },
        "date": 1793881149430,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 26888,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "44804 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 26888,
            "unit": "ns/op",
            "extra": "44804 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "44804 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "44804 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 25557,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "44767 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 25557,
            "unit": "ns/op",
            "extra": "44767 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "44767 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "44767 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 11.36,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 11.36,
            "unit": "ns/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 166.8,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "7369993 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 166.8,
            "unit": "ns/op",
            "extra": "7369993 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "7369993 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7369993 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 61671,
            "unit": "ns/op\t   63936 B/op\t     948 allocs/op",
            "extra": "19351 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 61671,
            "unit": "ns/op",
            "extra": "19351 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63936,
            "unit": "B/op",
            "extra": "19351 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "19351 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 34930,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "34226 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 34930,
            "unit": "ns/op",
            "extra": "34226 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "34226 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "34226 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 167666,
            "unit": "ns/op\t   61237 B/op\t     718 allocs/op",
            "extra": "6526 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 167666,
            "unit": "ns/op",
            "extra": "6526 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61237,
            "unit": "B/op",
            "extra": "6526 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "6526 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 2667,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "455851 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 2667,
            "unit": "ns/op",
            "extra": "455851 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "455851 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "455851 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 18785,
            "unit": "ns/op\t    6370 B/op\t      85 allocs/op",
            "extra": "63991 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 18785,
            "unit": "ns/op",
            "extra": "63991 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6370,
            "unit": "B/op",
            "extra": "63991 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "63991 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 9805,
            "unit": "ns/op\t    4498 B/op\t      81 allocs/op",
            "extra": "130263 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 9805,
            "unit": "ns/op",
            "extra": "130263 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4498,
            "unit": "B/op",
            "extra": "130263 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "130263 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 41893,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "28737 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 41893,
            "unit": "ns/op",
            "extra": "28737 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "28737 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "28737 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 2778,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "420016 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 2778,
            "unit": "ns/op",
            "extra": "420016 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "420016 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "420016 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 12914,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "94898 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 12914,
            "unit": "ns/op",
            "extra": "94898 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "94898 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "94898 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1172,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "951810 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1172,
            "unit": "ns/op",
            "extra": "951810 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "951810 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "951810 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 340.8,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "3505432 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 340.8,
            "unit": "ns/op",
            "extra": "3505432 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "3505432 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "3505432 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 6.151,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "194511690 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 6.151,
            "unit": "ns/op",
            "extra": "194511690 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "194511690 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "194511690 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 14935,
            "unit": "ns/op\t    1334 B/op\t      29 allocs/op",
            "extra": "79540 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 14935,
            "unit": "ns/op",
            "extra": "79540 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1334,
            "unit": "B/op",
            "extra": "79540 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "79540 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 5954,
            "unit": "ns/op\t     352 B/op\t       7 allocs/op",
            "extra": "214702 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 5954,
            "unit": "ns/op",
            "extra": "214702 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "214702 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "214702 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 1543,
            "unit": "ns/op\t     283 B/op\t       7 allocs/op",
            "extra": "794121 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1543,
            "unit": "ns/op",
            "extra": "794121 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 283,
            "unit": "B/op",
            "extra": "794121 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "794121 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 902.6,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "1320375 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 902.6,
            "unit": "ns/op",
            "extra": "1320375 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "1320375 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1320375 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 587,
            "unit": "ns/op\t     280 B/op\t       7 allocs/op",
            "extra": "2053356 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 587,
            "unit": "ns/op",
            "extra": "2053356 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 280,
            "unit": "B/op",
            "extra": "2053356 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "2053356 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 104957,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 104957,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 134.3,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "8603137 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 134.3,
            "unit": "ns/op",
            "extra": "8603137 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "8603137 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "8603137 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "f24fdf0c66d6204414ee0a95c43720968af66fe3",
          "message": "fix(frontend): stop leaking Arma 3 fields into Reforger/DayZ saves\n\nThe settings page initialised motd and other Arma 3-only defaults on every\nserver type, and the strict backend decoder rejected the resulting update\nwith 400 unknown field \"motd\". Initialise only fields of the concrete type.\n\nClose the SteamCMD log in the outcome test helper so the Windows temp-dir\ncleanup no longer fails the pre-commit suite.",
          "timestamp": "2026-11-07T15:44:21+01:00",
          "tree_id": "b8584ebe78fe51fef68d5b65fdc355f3c42520ed",
          "url": "https://github.com/ramius86/btcservermanager/commit/f24fdf0c66d6204414ee0a95c43720968af66fe3"
        },
        "date": 1794062764272,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 40760,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "29728 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 40760,
            "unit": "ns/op",
            "extra": "29728 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "29728 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "29728 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 37848,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "31584 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 37848,
            "unit": "ns/op",
            "extra": "31584 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "31584 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "31584 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 20.67,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "57369207 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 20.67,
            "unit": "ns/op",
            "extra": "57369207 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "57369207 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "57369207 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 286.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4171996 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 286.6,
            "unit": "ns/op",
            "extra": "4171996 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4171996 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4171996 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 113561,
            "unit": "ns/op\t   63937 B/op\t     948 allocs/op",
            "extra": "8974 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 113561,
            "unit": "ns/op",
            "extra": "8974 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63937,
            "unit": "B/op",
            "extra": "8974 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "8974 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 61390,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "19555 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 61390,
            "unit": "ns/op",
            "extra": "19555 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "19555 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "19555 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 302072,
            "unit": "ns/op\t   61291 B/op\t     718 allocs/op",
            "extra": "3676 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 302072,
            "unit": "ns/op",
            "extra": "3676 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61291,
            "unit": "B/op",
            "extra": "3676 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "3676 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 4681,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "243492 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 4681,
            "unit": "ns/op",
            "extra": "243492 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "243492 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "243492 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 33373,
            "unit": "ns/op\t    6371 B/op\t      85 allocs/op",
            "extra": "35410 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 33373,
            "unit": "ns/op",
            "extra": "35410 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6371,
            "unit": "B/op",
            "extra": "35410 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "35410 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 17293,
            "unit": "ns/op\t    4497 B/op\t      81 allocs/op",
            "extra": "72265 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 17293,
            "unit": "ns/op",
            "extra": "72265 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4497,
            "unit": "B/op",
            "extra": "72265 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "72265 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 71827,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "16665 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 71827,
            "unit": "ns/op",
            "extra": "16665 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "16665 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "16665 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 5110,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "230428 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 5110,
            "unit": "ns/op",
            "extra": "230428 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "230428 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "230428 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 21788,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "54070 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 21788,
            "unit": "ns/op",
            "extra": "54070 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "54070 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "54070 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1948,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "601364 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1948,
            "unit": "ns/op",
            "extra": "601364 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "601364 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "601364 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 604,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "1985983 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 604,
            "unit": "ns/op",
            "extra": "1985983 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "1985983 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1985983 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 10.65,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 10.65,
            "unit": "ns/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 26375,
            "unit": "ns/op\t    1337 B/op\t      29 allocs/op",
            "extra": "45266 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 26375,
            "unit": "ns/op",
            "extra": "45266 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1337,
            "unit": "B/op",
            "extra": "45266 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "45266 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 9850,
            "unit": "ns/op\t     352 B/op\t       7 allocs/op",
            "extra": "123838 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 9850,
            "unit": "ns/op",
            "extra": "123838 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "123838 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "123838 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 2839,
            "unit": "ns/op\t     288 B/op\t       7 allocs/op",
            "extra": "447992 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2839,
            "unit": "ns/op",
            "extra": "447992 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 288,
            "unit": "B/op",
            "extra": "447992 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "447992 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 1648,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "740938 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1648,
            "unit": "ns/op",
            "extra": "740938 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "740938 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "740938 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 1092,
            "unit": "ns/op\t     282 B/op\t       7 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1092,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 282,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 213380,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "5350 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 213380,
            "unit": "ns/op",
            "extra": "5350 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "5350 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "5350 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 258.9,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "4633580 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 258.9,
            "unit": "ns/op",
            "extra": "4633580 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "4633580 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "4633580 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3204653+ramius86@users.noreply.github.com",
            "name": "ramius86",
            "username": "ramius86"
          },
          "committer": {
            "email": "3204653+ramius86@users.noreply.github.com",
            "name": "ramius86",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "20db3f5552008ce725cf2c3e8182927e1fdd89de",
          "message": "feat(discordbot): add optional RSVP deadline lock for no-response members\n\nAdd a configurable RsvpLockHours window in Settings > Events: once it is\nreached, members who never answered can no longer RSVP through the bot and\nreceive an ephemeral notice, while members who already responded keep the\nability to change their answer until the event starts. Admin manual RSVP\nmanagement still bypasses the lock.\n\nWire the settings repository into the Discord service so changes apply\nwithout a restart, and cover the window calculation and participation\nlookup with tests.",
          "timestamp": "2026-11-13T19:00:24Z",
          "tree_id": "44f4191401ef62310c727abb7cd7399379305f09",
          "url": "https://github.com/ramius86/btcservermanager/commit/20db3f5552008ce725cf2c3e8182927e1fdd89de"
        },
        "date": 1794596520030,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 41086,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "29238 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 41086,
            "unit": "ns/op",
            "extra": "29238 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "29238 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "29238 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 40401,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "30387 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 40401,
            "unit": "ns/op",
            "extra": "30387 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "30387 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "30387 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 15.88,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "73735033 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 15.88,
            "unit": "ns/op",
            "extra": "73735033 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "73735033 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "73735033 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 246.9,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4683954 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 246.9,
            "unit": "ns/op",
            "extra": "4683954 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4683954 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4683954 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 101113,
            "unit": "ns/op\t   63936 B/op\t     948 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 101113,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63936,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 60932,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "19525 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 60932,
            "unit": "ns/op",
            "extra": "19525 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "19525 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "19525 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 288467,
            "unit": "ns/op\t   61295 B/op\t     718 allocs/op",
            "extra": "3982 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 288467,
            "unit": "ns/op",
            "extra": "3982 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61295,
            "unit": "B/op",
            "extra": "3982 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "3982 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 4440,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "267728 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 4440,
            "unit": "ns/op",
            "extra": "267728 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "267728 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "267728 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 32265,
            "unit": "ns/op\t    6371 B/op\t      85 allocs/op",
            "extra": "37026 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 32265,
            "unit": "ns/op",
            "extra": "37026 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6371,
            "unit": "B/op",
            "extra": "37026 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "37026 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 15787,
            "unit": "ns/op\t    4497 B/op\t      81 allocs/op",
            "extra": "76467 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 15787,
            "unit": "ns/op",
            "extra": "76467 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4497,
            "unit": "B/op",
            "extra": "76467 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "76467 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 89183,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "13118 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 89183,
            "unit": "ns/op",
            "extra": "13118 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "13118 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "13118 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 5013,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "236038 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 5013,
            "unit": "ns/op",
            "extra": "236038 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "236038 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "236038 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 19802,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "60691 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 19802,
            "unit": "ns/op",
            "extra": "60691 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "60691 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "60691 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1951,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "580712 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1951,
            "unit": "ns/op",
            "extra": "580712 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "580712 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "580712 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 618.3,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "1934257 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 618.3,
            "unit": "ns/op",
            "extra": "1934257 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "1934257 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1934257 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 10.19,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 10.19,
            "unit": "ns/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 25245,
            "unit": "ns/op\t    1335 B/op\t      29 allocs/op",
            "extra": "47517 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 25245,
            "unit": "ns/op",
            "extra": "47517 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1335,
            "unit": "B/op",
            "extra": "47517 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "47517 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 9696,
            "unit": "ns/op\t     352 B/op\t       7 allocs/op",
            "extra": "122874 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 9696,
            "unit": "ns/op",
            "extra": "122874 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "122874 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "122874 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 2532,
            "unit": "ns/op\t     286 B/op\t       7 allocs/op",
            "extra": "467912 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2532,
            "unit": "ns/op",
            "extra": "467912 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 286,
            "unit": "B/op",
            "extra": "467912 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "467912 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 1527,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "786094 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1527,
            "unit": "ns/op",
            "extra": "786094 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "786094 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "786094 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 1103,
            "unit": "ns/op\t     282 B/op\t       7 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1103,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 282,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 206495,
            "unit": "ns/op\t   24001 B/op\t    1000 allocs/op",
            "extra": "5623 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 206495,
            "unit": "ns/op",
            "extra": "5623 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24001,
            "unit": "B/op",
            "extra": "5623 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "5623 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 273.6,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "4398362 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 273.6,
            "unit": "ns/op",
            "extra": "4398362 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "4398362 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "4398362 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "3204653+ramius86@users.noreply.github.com",
            "name": "ramius86",
            "username": "ramius86"
          },
          "committer": {
            "email": "3204653+ramius86@users.noreply.github.com",
            "name": "ramius86",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "73eaeb95e9d7147d149e3c7b2741d45fd6b7691f",
          "message": "chore(deps): bump Go to 1.26.11 and update backend and frontend dependencies",
          "timestamp": "2026-11-13T19:16:53Z",
          "tree_id": "2d1ace91cf8432837e2a65a7e49a43f1a1e1896f",
          "url": "https://github.com/ramius86/btcservermanager/commit/73eaeb95e9d7147d149e3c7b2741d45fd6b7691f"
        },
        "date": 1794597775923,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 34571,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "34519 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 34571,
            "unit": "ns/op",
            "extra": "34519 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "34519 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "34519 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 32651,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "36514 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 32651,
            "unit": "ns/op",
            "extra": "36514 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "36514 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "36514 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 14.11,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "80628986 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 14.11,
            "unit": "ns/op",
            "extra": "80628986 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "80628986 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "80628986 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 192.5,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "6223935 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 192.5,
            "unit": "ns/op",
            "extra": "6223935 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "6223935 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "6223935 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 83572,
            "unit": "ns/op\t   63936 B/op\t     948 allocs/op",
            "extra": "14302 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 83572,
            "unit": "ns/op",
            "extra": "14302 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63936,
            "unit": "B/op",
            "extra": "14302 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "14302 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 45084,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "26354 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 45084,
            "unit": "ns/op",
            "extra": "26354 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "26354 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "26354 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 233065,
            "unit": "ns/op\t   61254 B/op\t     718 allocs/op",
            "extra": "4719 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 233065,
            "unit": "ns/op",
            "extra": "4719 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61254,
            "unit": "B/op",
            "extra": "4719 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "4719 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 3594,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "327910 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 3594,
            "unit": "ns/op",
            "extra": "327910 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "327910 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "327910 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 24990,
            "unit": "ns/op\t    6370 B/op\t      85 allocs/op",
            "extra": "48679 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 24990,
            "unit": "ns/op",
            "extra": "48679 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6370,
            "unit": "B/op",
            "extra": "48679 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "48679 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 12107,
            "unit": "ns/op\t    4497 B/op\t      81 allocs/op",
            "extra": "97455 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 12107,
            "unit": "ns/op",
            "extra": "97455 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4497,
            "unit": "B/op",
            "extra": "97455 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "97455 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 57043,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "20991 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 57043,
            "unit": "ns/op",
            "extra": "20991 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "20991 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "20991 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 3784,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "305130 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 3784,
            "unit": "ns/op",
            "extra": "305130 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "305130 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "305130 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 16017,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "74137 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 16017,
            "unit": "ns/op",
            "extra": "74137 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "74137 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "74137 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1445,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "825717 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1445,
            "unit": "ns/op",
            "extra": "825717 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "825717 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "825717 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 444.5,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "2682717 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 444.5,
            "unit": "ns/op",
            "extra": "2682717 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "2682717 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2682717 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 8.678,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "137092398 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 8.678,
            "unit": "ns/op",
            "extra": "137092398 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "137092398 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "137092398 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 20320,
            "unit": "ns/op\t    1339 B/op\t      29 allocs/op",
            "extra": "58912 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 20320,
            "unit": "ns/op",
            "extra": "58912 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1339,
            "unit": "B/op",
            "extra": "58912 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "58912 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 7741,
            "unit": "ns/op\t     353 B/op\t       7 allocs/op",
            "extra": "154196 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 7741,
            "unit": "ns/op",
            "extra": "154196 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 353,
            "unit": "B/op",
            "extra": "154196 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "154196 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 2008,
            "unit": "ns/op\t     285 B/op\t       7 allocs/op",
            "extra": "600567 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2008,
            "unit": "ns/op",
            "extra": "600567 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 285,
            "unit": "B/op",
            "extra": "600567 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "600567 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 1345,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "895130 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1345,
            "unit": "ns/op",
            "extra": "895130 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "895130 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "895130 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 828.5,
            "unit": "ns/op\t     285 B/op\t       7 allocs/op",
            "extra": "1456641 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 828.5,
            "unit": "ns/op",
            "extra": "1456641 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 285,
            "unit": "B/op",
            "extra": "1456641 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1456641 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 174065,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "6555 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 174065,
            "unit": "ns/op",
            "extra": "6555 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "6555 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "6555 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 207.3,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "5820289 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 207.3,
            "unit": "ns/op",
            "extra": "5820289 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5820289 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "5820289 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b45a797ea045466b434c07b685b6e71168fc901c",
          "message": "ci: deploy main when a pull request is merged (#106)\n\n* ci: deploy main through the compose deployment API\n\nAdd a verify job (lint, build, vet, integration tests, frontend test and\nbuild) and a deploy job that queues the compose deployment and waits for\nits result. The deploy runs only when the push to main comes from a\nmerged pull request.\n\nThe deploy job prints only HTTP status codes, never response bodies,\ndeployment ids or build logs, and uses no checkout or repository token.\n\n* chore(ci): bump setup-go and dependency-review pins\n\nsetup-go 7.0.0 -> 7.1.0, dependency-review-action v5 -> v5.0.1.\n\n---------\n\nCo-authored-by: Marco <3204653+ramius86@users.noreply.github.com>",
          "timestamp": "2026-11-23T18:15:38+01:00",
          "tree_id": "7747775744cb72ab7517342c2c2a41f55a263353",
          "url": "https://github.com/ramius86/btcservermanager/commit/b45a797ea045466b434c07b685b6e71168fc901c"
        },
        "date": 1795454213945,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 34418,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "34599 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 34418,
            "unit": "ns/op",
            "extra": "34599 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "34599 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "34599 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 32441,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "36854 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 32441,
            "unit": "ns/op",
            "extra": "36854 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "36854 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "36854 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 14.34,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "80769164 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 14.34,
            "unit": "ns/op",
            "extra": "80769164 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "80769164 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "80769164 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 200.7,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "6162698 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 200.7,
            "unit": "ns/op",
            "extra": "6162698 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "6162698 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "6162698 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 83080,
            "unit": "ns/op\t   63936 B/op\t     948 allocs/op",
            "extra": "14439 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 83080,
            "unit": "ns/op",
            "extra": "14439 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63936,
            "unit": "B/op",
            "extra": "14439 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "14439 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 47362,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "26785 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 47362,
            "unit": "ns/op",
            "extra": "26785 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "26785 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "26785 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 228615,
            "unit": "ns/op\t   61309 B/op\t     718 allocs/op",
            "extra": "4914 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 228615,
            "unit": "ns/op",
            "extra": "4914 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61309,
            "unit": "B/op",
            "extra": "4914 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "4914 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 3581,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "331668 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 3581,
            "unit": "ns/op",
            "extra": "331668 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "331668 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "331668 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 24162,
            "unit": "ns/op\t    6371 B/op\t      85 allocs/op",
            "extra": "48626 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 24162,
            "unit": "ns/op",
            "extra": "48626 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6371,
            "unit": "B/op",
            "extra": "48626 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "48626 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 11912,
            "unit": "ns/op\t    4497 B/op\t      81 allocs/op",
            "extra": "101748 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 11912,
            "unit": "ns/op",
            "extra": "101748 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4497,
            "unit": "B/op",
            "extra": "101748 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "101748 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 56263,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "21295 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 56263,
            "unit": "ns/op",
            "extra": "21295 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "21295 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "21295 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 3662,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "316278 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 3662,
            "unit": "ns/op",
            "extra": "316278 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "316278 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "316278 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 15990,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "74948 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 15990,
            "unit": "ns/op",
            "extra": "74948 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "74948 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "74948 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1434,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "831470 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1434,
            "unit": "ns/op",
            "extra": "831470 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "831470 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "831470 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 453.7,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "2582664 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 453.7,
            "unit": "ns/op",
            "extra": "2582664 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "2582664 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2582664 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 8.489,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "141441861 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 8.489,
            "unit": "ns/op",
            "extra": "141441861 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "141441861 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "141441861 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 20531,
            "unit": "ns/op\t    1340 B/op\t      29 allocs/op",
            "extra": "57751 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 20531,
            "unit": "ns/op",
            "extra": "57751 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1340,
            "unit": "B/op",
            "extra": "57751 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "57751 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 7663,
            "unit": "ns/op\t     353 B/op\t       7 allocs/op",
            "extra": "157323 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 7663,
            "unit": "ns/op",
            "extra": "157323 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 353,
            "unit": "B/op",
            "extra": "157323 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "157323 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 1984,
            "unit": "ns/op\t     282 B/op\t       7 allocs/op",
            "extra": "652903 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1984,
            "unit": "ns/op",
            "extra": "652903 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 282,
            "unit": "B/op",
            "extra": "652903 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "652903 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 1344,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "888891 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1344,
            "unit": "ns/op",
            "extra": "888891 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "888891 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "888891 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 807,
            "unit": "ns/op\t     284 B/op\t       7 allocs/op",
            "extra": "1504159 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 807,
            "unit": "ns/op",
            "extra": "1504159 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 284,
            "unit": "B/op",
            "extra": "1504159 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1504159 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 174126,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "6344 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 174126,
            "unit": "ns/op",
            "extra": "6344 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "6344 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "6344 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 218.9,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "5803892 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 218.9,
            "unit": "ns/op",
            "extra": "5803892 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "5803892 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "5803892 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "723fc766d13e0cbbb7b9789e773483e8f75551c2",
          "message": "feat(server): restore running servers after a manager restart (#107)\n\nPersist the intent to run on the server row (`desired_running`), set when a\nstart succeeds and cleared on a user stop, so a container restart can bring\nthe game servers back.\n\nAt startup the manager starts those servers again, waits until the game\nanswers its query with a map, and retries up to three times with a backoff.\nA server that keeps failing is left stopped, its intent is cleared and an\nalert is sent to Discord. Reforger gets a longer window because it downloads\nits mods while starting.\n\nThe behaviour is behind a new \"Restore servers on startup\" switch in\nSettings > System, enabled by default.",
          "timestamp": "2026-11-23T19:04:25+01:00",
          "tree_id": "86aee04e061fa42006ed147596ba2044410dc5da",
          "url": "https://github.com/ramius86/btcservermanager/commit/723fc766d13e0cbbb7b9789e773483e8f75551c2"
        },
        "date": 1795457138906,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 48985,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "24414 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 48985,
            "unit": "ns/op",
            "extra": "24414 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "24414 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "24414 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 48153,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "24854 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 48153,
            "unit": "ns/op",
            "extra": "24854 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "24854 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "24854 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 20.17,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "58388929 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 20.17,
            "unit": "ns/op",
            "extra": "58388929 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "58388929 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "58388929 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 306.5,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "3947002 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 306.5,
            "unit": "ns/op",
            "extra": "3947002 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "3947002 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3947002 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 118552,
            "unit": "ns/op\t   63936 B/op\t     948 allocs/op",
            "extra": "10117 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 118552,
            "unit": "ns/op",
            "extra": "10117 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63936,
            "unit": "B/op",
            "extra": "10117 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "10117 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 63315,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "18896 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 63315,
            "unit": "ns/op",
            "extra": "18896 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "18896 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "18896 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 335008,
            "unit": "ns/op\t   61255 B/op\t     718 allocs/op",
            "extra": "3355 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 335008,
            "unit": "ns/op",
            "extra": "3355 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61255,
            "unit": "B/op",
            "extra": "3355 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "3355 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 5192,
            "unit": "ns/op\t     506 B/op\t       9 allocs/op",
            "extra": "235234 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 5192,
            "unit": "ns/op",
            "extra": "235234 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 506,
            "unit": "B/op",
            "extra": "235234 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "235234 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 35860,
            "unit": "ns/op\t    6371 B/op\t      85 allocs/op",
            "extra": "31484 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 35860,
            "unit": "ns/op",
            "extra": "31484 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6371,
            "unit": "B/op",
            "extra": "31484 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "31484 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 17057,
            "unit": "ns/op\t    4498 B/op\t      81 allocs/op",
            "extra": "69790 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 17057,
            "unit": "ns/op",
            "extra": "69790 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4498,
            "unit": "B/op",
            "extra": "69790 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "69790 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 83445,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "14744 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 83445,
            "unit": "ns/op",
            "extra": "14744 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "14744 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "14744 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 6272,
            "unit": "ns/op\t    3073 B/op\t       1 allocs/op",
            "extra": "178708 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 6272,
            "unit": "ns/op",
            "extra": "178708 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3073,
            "unit": "B/op",
            "extra": "178708 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "178708 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 23315,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "51846 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 23315,
            "unit": "ns/op",
            "extra": "51846 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "51846 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "51846 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 2159,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "568570 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 2159,
            "unit": "ns/op",
            "extra": "568570 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "568570 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "568570 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 643.5,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "1868074 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 643.5,
            "unit": "ns/op",
            "extra": "1868074 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "1868074 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1868074 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 12.04,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "99496538 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 12.04,
            "unit": "ns/op",
            "extra": "99496538 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "99496538 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "99496538 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 28796,
            "unit": "ns/op\t    1323 B/op\t      29 allocs/op",
            "extra": "41464 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 28796,
            "unit": "ns/op",
            "extra": "41464 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1323,
            "unit": "B/op",
            "extra": "41464 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "41464 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 10736,
            "unit": "ns/op\t     352 B/op\t       7 allocs/op",
            "extra": "108861 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 10736,
            "unit": "ns/op",
            "extra": "108861 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "108861 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "108861 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 2888,
            "unit": "ns/op\t     288 B/op\t       7 allocs/op",
            "extra": "443385 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2888,
            "unit": "ns/op",
            "extra": "443385 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 288,
            "unit": "B/op",
            "extra": "443385 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "443385 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 1860,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "642553 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1860,
            "unit": "ns/op",
            "extra": "642553 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "642553 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "642553 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 1178,
            "unit": "ns/op\t     282 B/op\t       7 allocs/op",
            "extra": "1016732 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1178,
            "unit": "ns/op",
            "extra": "1016732 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 282,
            "unit": "B/op",
            "extra": "1016732 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1016732 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 246528,
            "unit": "ns/op\t   24001 B/op\t    1000 allocs/op",
            "extra": "4462 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 246528,
            "unit": "ns/op",
            "extra": "4462 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24001,
            "unit": "B/op",
            "extra": "4462 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "4462 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 288.7,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "4165716 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 288.7,
            "unit": "ns/op",
            "extra": "4165716 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "4165716 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "4165716 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9c51de290ba6a391c7077da20744483d21a06855",
          "message": "chore(deps): weekly update 2026-11-23 (#108)\n\nGo (backend):\n- golang.org/x/net v0.62.0 -> v0.63.0\n- modernc.org/sqlite v1.62.0 -> v1.63.0 (libc 1.81.0 -> 1.82.13, memory 1.12.1 -> 1.13.0)\n- MicahParks/jwkset (indirect) v0.11.4 -> v0.12.0\n\nnpm (frontend):\n- chartjs-plugin-zoom 2.2.0 -> 3.0.1 (major; Hammer.js removed, options unchanged)\n- autoprefixer 10.6.2 -> 10.7.0\n- lucide-react 1.72.0 -> 1.78.0\n- postcss 8.5.32 -> 8.5.33\n- react-router-dom 7.18.5 -> 7.18.6\n- react-virtuoso 4.18.22 -> 4.18.24\n- tailwind-merge 3.7.0 -> 3.7.1\n- vitest 5.1.0 -> 5.1.1\n\nGitHub Actions: all at latest release, no changes.\nDockerfile base images: current (golang 1.27.4 = latest stable patch, node/steamcmd floating tags), no changes.\n\nChecks: go build, go vet, golangci-lint (0 issues), govulncheck (clean),\ngo test -race, go test -tags integration -race, npm ci, npm test (77/77), npm run build.",
          "timestamp": "2026-11-23T19:21:47+01:00",
          "tree_id": "1f35be4dfbb116bf6618fc2783bf6ebb2b32b8ff",
          "url": "https://github.com/ramius86/btcservermanager/commit/9c51de290ba6a391c7077da20744483d21a06855"
        },
        "date": 1795458191866,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 41061,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "28759 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 41061,
            "unit": "ns/op",
            "extra": "28759 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "28759 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "28759 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 38136,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "31333 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 38136,
            "unit": "ns/op",
            "extra": "31333 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "31333 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "31333 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 19.81,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "60401270 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 19.81,
            "unit": "ns/op",
            "extra": "60401270 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "60401270 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "60401270 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 303.9,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "3948992 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 303.9,
            "unit": "ns/op",
            "extra": "3948992 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "3948992 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "3948992 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 113207,
            "unit": "ns/op\t   63937 B/op\t     948 allocs/op",
            "extra": "9025 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 113207,
            "unit": "ns/op",
            "extra": "9025 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63937,
            "unit": "B/op",
            "extra": "9025 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "9025 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 62927,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "19068 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 62927,
            "unit": "ns/op",
            "extra": "19068 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "19068 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "19068 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 301254,
            "unit": "ns/op\t   61340 B/op\t     718 allocs/op",
            "extra": "3729 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 301254,
            "unit": "ns/op",
            "extra": "3729 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61340,
            "unit": "B/op",
            "extra": "3729 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "3729 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 4682,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "254036 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 4682,
            "unit": "ns/op",
            "extra": "254036 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "254036 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "254036 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 33914,
            "unit": "ns/op\t    6371 B/op\t      85 allocs/op",
            "extra": "36288 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 33914,
            "unit": "ns/op",
            "extra": "36288 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6371,
            "unit": "B/op",
            "extra": "36288 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "36288 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 16749,
            "unit": "ns/op\t    4497 B/op\t      81 allocs/op",
            "extra": "60660 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 16749,
            "unit": "ns/op",
            "extra": "60660 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4497,
            "unit": "B/op",
            "extra": "60660 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "60660 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 71722,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "16596 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 71722,
            "unit": "ns/op",
            "extra": "16596 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "16596 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "16596 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 5058,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "233791 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 5058,
            "unit": "ns/op",
            "extra": "233791 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "233791 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "233791 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 22250,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "53274 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 22250,
            "unit": "ns/op",
            "extra": "53274 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "53274 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "53274 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1963,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "610681 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1963,
            "unit": "ns/op",
            "extra": "610681 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "610681 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "610681 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 607.4,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "1972940 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 607.4,
            "unit": "ns/op",
            "extra": "1972940 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "1972940 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1972940 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 10.64,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 10.64,
            "unit": "ns/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 26572,
            "unit": "ns/op\t    1340 B/op\t      29 allocs/op",
            "extra": "45441 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 26572,
            "unit": "ns/op",
            "extra": "45441 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1340,
            "unit": "B/op",
            "extra": "45441 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "45441 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 10216,
            "unit": "ns/op\t     352 B/op\t       7 allocs/op",
            "extra": "118166 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 10216,
            "unit": "ns/op",
            "extra": "118166 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "118166 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "118166 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 2688,
            "unit": "ns/op\t     287 B/op\t       7 allocs/op",
            "extra": "457936 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2688,
            "unit": "ns/op",
            "extra": "457936 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 287,
            "unit": "B/op",
            "extra": "457936 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "457936 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 1670,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "741793 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1670,
            "unit": "ns/op",
            "extra": "741793 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "741793 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "741793 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 1111,
            "unit": "ns/op\t     282 B/op\t       7 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1111,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 282,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 206875,
            "unit": "ns/op\t   24001 B/op\t    1000 allocs/op",
            "extra": "5469 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 206875,
            "unit": "ns/op",
            "extra": "5469 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24001,
            "unit": "B/op",
            "extra": "5469 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "5469 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 259.3,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "4630542 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 259.3,
            "unit": "ns/op",
            "extra": "4630542 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "4630542 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "4630542 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "94875a38330e269200c61f0a5bf9520f6f32794e",
          "message": "chore(deps): weekly update 2026-11-27 (#109)\n\n* chore(deps): weekly update 2026-11-27\n\nGo modules:\n- modernc.org/libc v1.82.13 => v1.82.14\n- modernc.org/memory v1.13.0 => v1.13.1\n\nnpm:\n- vite 8.3.8 => 8.4.0\n- vitest 5.1.1 => 5.1.2\n- lucide-react 1.78.0 => 1.82.0\n- @types/react 19.3.0 => 19.3.3\n- chart.js 4.6.1 => 4.6.2\n- chartjs-plugin-zoom 3.0.1 => 3.0.2\n- postcss 8.5.33 => 8.5.34\n- react-router-dom 7.18.6 => 7.18.7\n\nTooling:\n- golangci-lint v2.14.0 => v2.15.0 (CI + pre-commit)\n- fix errcheck report in dry_run.go (explicitly discard drained error)\n\n* fix(deps): bump gorilla/websocket to fix GO-2026-6278\n\nWeak PRNG for WebSocket mask key (indirect dep via discordgo);\ngovulncheck reports affected code paths in the discordbot service.",
          "timestamp": "2026-11-27T10:46:44+01:00",
          "tree_id": "fae10780b99195d11ce54a888fa31bd0870d564e",
          "url": "https://github.com/ramius86/btcservermanager/commit/94875a38330e269200c61f0a5bf9520f6f32794e"
        },
        "date": 1795772891064,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 40580,
            "unit": "ns/op\t    4384 B/op\t      66 allocs/op",
            "extra": "29487 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 40580,
            "unit": "ns/op",
            "extra": "29487 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4384,
            "unit": "B/op",
            "extra": "29487 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 66,
            "unit": "allocs/op",
            "extra": "29487 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 38215,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "31317 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 38215,
            "unit": "ns/op",
            "extra": "31317 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "31317 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "31317 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 19.65,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "60678364 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 19.65,
            "unit": "ns/op",
            "extra": "60678364 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "60678364 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "60678364 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 279,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4309768 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 279,
            "unit": "ns/op",
            "extra": "4309768 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4309768 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4309768 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 113008,
            "unit": "ns/op\t   63937 B/op\t     948 allocs/op",
            "extra": "10502 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 113008,
            "unit": "ns/op",
            "extra": "10502 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63937,
            "unit": "B/op",
            "extra": "10502 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "10502 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 62566,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "19240 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 62566,
            "unit": "ns/op",
            "extra": "19240 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "19240 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "19240 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 306383,
            "unit": "ns/op\t   61273 B/op\t     718 allocs/op",
            "extra": "3668 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 306383,
            "unit": "ns/op",
            "extra": "3668 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61273,
            "unit": "B/op",
            "extra": "3668 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "3668 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 4874,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "234363 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 4874,
            "unit": "ns/op",
            "extra": "234363 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "234363 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "234363 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 33034,
            "unit": "ns/op\t    6371 B/op\t      85 allocs/op",
            "extra": "35989 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 33034,
            "unit": "ns/op",
            "extra": "35989 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6371,
            "unit": "B/op",
            "extra": "35989 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "35989 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 16307,
            "unit": "ns/op\t    4498 B/op\t      81 allocs/op",
            "extra": "70704 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 16307,
            "unit": "ns/op",
            "extra": "70704 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4498,
            "unit": "B/op",
            "extra": "70704 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "70704 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 74775,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "16167 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 74775,
            "unit": "ns/op",
            "extra": "16167 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "16167 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "16167 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 5093,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "228277 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 5093,
            "unit": "ns/op",
            "extra": "228277 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "228277 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "228277 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 22639,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "53473 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 22639,
            "unit": "ns/op",
            "extra": "53473 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "53473 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "53473 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 2003,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "510334 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 2003,
            "unit": "ns/op",
            "extra": "510334 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "510334 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "510334 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 604,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "1983472 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 604,
            "unit": "ns/op",
            "extra": "1983472 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "1983472 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1983472 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 10.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 10.6,
            "unit": "ns/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 26370,
            "unit": "ns/op\t    1340 B/op\t      29 allocs/op",
            "extra": "45363 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 26370,
            "unit": "ns/op",
            "extra": "45363 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1340,
            "unit": "B/op",
            "extra": "45363 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "45363 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 9909,
            "unit": "ns/op\t     352 B/op\t       7 allocs/op",
            "extra": "119770 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 9909,
            "unit": "ns/op",
            "extra": "119770 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "119770 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "119770 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 2684,
            "unit": "ns/op\t     288 B/op\t       7 allocs/op",
            "extra": "449598 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2684,
            "unit": "ns/op",
            "extra": "449598 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 288,
            "unit": "B/op",
            "extra": "449598 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "449598 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 1651,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "731245 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1651,
            "unit": "ns/op",
            "extra": "731245 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "731245 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "731245 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 1079,
            "unit": "ns/op\t     282 B/op\t       7 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1079,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 282,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 218099,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "5217 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 218099,
            "unit": "ns/op",
            "extra": "5217 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "5217 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "5217 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 265.7,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "4166619 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 265.7,
            "unit": "ns/op",
            "extra": "4166619 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "4166619 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "4166619 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2c26b215fe535ecf9e9d7624f64486e4970b7883",
          "message": "chore(deps): weekly update 2026-12-04 (#110)\n\nGo:\n- github.com/golang-jwt/jwt/v5 v5.3.1 -> v5.4.0\n- modernc.org/sqlite v1.63.0 -> v1.64.0\n- github.com/ncruces/go-strftime v1.1.0 -> v1.2.0\n- transitive deps bumped (go mod tidy), go 1.26.11 unchanged\n\nnpm:\n- react-chartjs-2 5.3.1 -> 6.0.0 (ESM-only; Vite/vitest compatible)\n- vite 8.4.0 -> 8.4.1\n- @vitejs/plugin-react 6.3.0 -> 6.3.1\n- lucide-react 1.82.0 -> 1.87.0\n- autoprefixer 10.7.0 -> 10.7.1\n- tailwind-merge 3.7.1 -> 3.7.3\n\nActions:\n- actions/setup-node v7.1.0 -> v7.2.0 (pinned SHA)\n- CI node-version 22 -> 24 (LTS, verified locally)\n\nRuntime/tooling verified current: golangci-lint v2.15.0 (pinned),\nGo 1.27.4 (Dockerfile), govulncheck v1.10.0, npm audit clean.",
          "timestamp": "2026-12-04T10:39:14+01:00",
          "tree_id": "7e69dc6abafa254406e121bb84c7fabd28c590c8",
          "url": "https://github.com/ramius86/btcservermanager/commit/2c26b215fe535ecf9e9d7624f64486e4970b7883"
        },
        "date": 1796377226574,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 28208,
            "unit": "ns/op\t    4465 B/op\t      70 allocs/op",
            "extra": "42937 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 28208,
            "unit": "ns/op",
            "extra": "42937 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4465,
            "unit": "B/op",
            "extra": "42937 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 70,
            "unit": "allocs/op",
            "extra": "42937 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 26368,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "45474 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 26368,
            "unit": "ns/op",
            "extra": "45474 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "45474 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "45474 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 11.17,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 11.17,
            "unit": "ns/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 155,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "7819848 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 155,
            "unit": "ns/op",
            "extra": "7819848 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "7819848 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "7819848 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 65687,
            "unit": "ns/op\t   63936 B/op\t     948 allocs/op",
            "extra": "17832 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 65687,
            "unit": "ns/op",
            "extra": "17832 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63936,
            "unit": "B/op",
            "extra": "17832 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "17832 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 37697,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "33553 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 37697,
            "unit": "ns/op",
            "extra": "33553 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "33553 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "33553 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 180021,
            "unit": "ns/op\t   61253 B/op\t     718 allocs/op",
            "extra": "6133 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 180021,
            "unit": "ns/op",
            "extra": "6133 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61253,
            "unit": "B/op",
            "extra": "6133 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "6133 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 2806,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "402661 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 2806,
            "unit": "ns/op",
            "extra": "402661 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "402661 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "402661 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 20325,
            "unit": "ns/op\t    6370 B/op\t      85 allocs/op",
            "extra": "60450 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 20325,
            "unit": "ns/op",
            "extra": "60450 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6370,
            "unit": "B/op",
            "extra": "60450 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "60450 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 9904,
            "unit": "ns/op\t    4498 B/op\t      81 allocs/op",
            "extra": "120792 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 9904,
            "unit": "ns/op",
            "extra": "120792 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4498,
            "unit": "B/op",
            "extra": "120792 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "120792 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 44662,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "27247 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 44662,
            "unit": "ns/op",
            "extra": "27247 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "27247 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "27247 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 3002,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "394567 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 3002,
            "unit": "ns/op",
            "extra": "394567 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "394567 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "394567 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 13700,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "88105 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 13700,
            "unit": "ns/op",
            "extra": "88105 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "88105 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "88105 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1200,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "992143 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1200,
            "unit": "ns/op",
            "extra": "992143 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "992143 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "992143 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 350.6,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "3381402 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 350.6,
            "unit": "ns/op",
            "extra": "3381402 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "3381402 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "3381402 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 6.211,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "192877428 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 6.211,
            "unit": "ns/op",
            "extra": "192877428 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "192877428 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "192877428 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 15127,
            "unit": "ns/op\t    1334 B/op\t      29 allocs/op",
            "extra": "80092 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 15127,
            "unit": "ns/op",
            "extra": "80092 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1334,
            "unit": "B/op",
            "extra": "80092 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "80092 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 5703,
            "unit": "ns/op\t     352 B/op\t       7 allocs/op",
            "extra": "206838 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 5703,
            "unit": "ns/op",
            "extra": "206838 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 352,
            "unit": "B/op",
            "extra": "206838 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "206838 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 1575,
            "unit": "ns/op\t     285 B/op\t       7 allocs/op",
            "extra": "742543 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1575,
            "unit": "ns/op",
            "extra": "742543 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 285,
            "unit": "B/op",
            "extra": "742543 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "742543 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 961.6,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "1243041 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 961.6,
            "unit": "ns/op",
            "extra": "1243041 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "1243041 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "1243041 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 623.7,
            "unit": "ns/op\t     281 B/op\t       7 allocs/op",
            "extra": "1975868 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 623.7,
            "unit": "ns/op",
            "extra": "1975868 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 281,
            "unit": "B/op",
            "extra": "1975868 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1975868 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 108587,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 108587,
            "unit": "ns/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "10000 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 138.8,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "8585365 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 138.8,
            "unit": "ns/op",
            "extra": "8585365 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "8585365 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "8585365 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "distinct": true,
          "id": "754bdfa107177ac83b52a3741060f6d864c0d2f3",
          "message": "fix(server): accept an A2S reply without a map as running\n\nThe startup restore required info.Map to be non-empty, but Arma 3 answers\nA2S with an empty map while it waits for an admin to start a mission (the\n\"Waiting\" state). The manager treated that valid answer as \"no answer\",\nkilled the server at the 10 minute timeout, retried three times and then\ncleared desired_running and sent a false \"did not come back\" alert.\n\nTreat any successful A2S reply as the liveness signal and keep the map as\ndisplay data only. A server that is still writing logs stays alive past the\nsoft timeout, up to a hard cap, instead of being killed mid-load. The last\nquery error is kept on the instance so the alert names the port and the real\nfailure, and an Arma 3 query port other than game port + 1 is logged.\n\nAlso fix the A2S extra-data flag order, which shifted Arma 3 tags by the\nSteamID bytes.\n\nTests cover a reply without a map, a slow boot that keeps logging, and a\nreal Arma 3 extra-data packet.",
          "timestamp": "2026-12-12T23:22:36+01:00",
          "tree_id": "a3d298e162946af98ef6d4419f4882d6edad695d",
          "url": "https://github.com/ramius86/btcservermanager/commit/754bdfa107177ac83b52a3741060f6d864c0d2f3"
        },
        "date": 1797114229632,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 37546,
            "unit": "ns/op\t    4465 B/op\t      70 allocs/op",
            "extra": "31753 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 37546,
            "unit": "ns/op",
            "extra": "31753 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4465,
            "unit": "B/op",
            "extra": "31753 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 70,
            "unit": "allocs/op",
            "extra": "31753 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 34535,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "34746 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 34535,
            "unit": "ns/op",
            "extra": "34746 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "34746 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "34746 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 18.36,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "65960772 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 18.36,
            "unit": "ns/op",
            "extra": "65960772 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "65960772 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "65960772 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 279.5,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4262808 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 279.5,
            "unit": "ns/op",
            "extra": "4262808 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4262808 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4262808 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 106432,
            "unit": "ns/op\t   63936 B/op\t     948 allocs/op",
            "extra": "9523 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 106432,
            "unit": "ns/op",
            "extra": "9523 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63936,
            "unit": "B/op",
            "extra": "9523 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "9523 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 61414,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "19362 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 61414,
            "unit": "ns/op",
            "extra": "19362 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "19362 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "19362 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 270778,
            "unit": "ns/op\t   61359 B/op\t     718 allocs/op",
            "extra": "4120 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 270778,
            "unit": "ns/op",
            "extra": "4120 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61359,
            "unit": "B/op",
            "extra": "4120 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "4120 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 4153,
            "unit": "ns/op\t     506 B/op\t       9 allocs/op",
            "extra": "283071 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 4153,
            "unit": "ns/op",
            "extra": "283071 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 506,
            "unit": "B/op",
            "extra": "283071 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "283071 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 28108,
            "unit": "ns/op\t    6370 B/op\t      85 allocs/op",
            "extra": "42331 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 28108,
            "unit": "ns/op",
            "extra": "42331 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6370,
            "unit": "B/op",
            "extra": "42331 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "42331 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 13800,
            "unit": "ns/op\t    4497 B/op\t      81 allocs/op",
            "extra": "86426 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 13800,
            "unit": "ns/op",
            "extra": "86426 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4497,
            "unit": "B/op",
            "extra": "86426 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "86426 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 76146,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "15619 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 76146,
            "unit": "ns/op",
            "extra": "15619 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "15619 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "15619 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 4533,
            "unit": "ns/op\t    3073 B/op\t       1 allocs/op",
            "extra": "273304 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 4533,
            "unit": "ns/op",
            "extra": "273304 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3073,
            "unit": "B/op",
            "extra": "273304 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "273304 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 19684,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "60001 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 19684,
            "unit": "ns/op",
            "extra": "60001 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "60001 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "60001 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1849,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "627999 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1849,
            "unit": "ns/op",
            "extra": "627999 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "627999 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "627999 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 602.8,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "2055501 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 602.8,
            "unit": "ns/op",
            "extra": "2055501 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "2055501 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2055501 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 10.07,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 10.07,
            "unit": "ns/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 26527,
            "unit": "ns/op\t    1343 B/op\t      29 allocs/op",
            "extra": "44547 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 26527,
            "unit": "ns/op",
            "extra": "44547 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1343,
            "unit": "B/op",
            "extra": "44547 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "44547 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 10344,
            "unit": "ns/op\t     353 B/op\t       7 allocs/op",
            "extra": "114894 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 10344,
            "unit": "ns/op",
            "extra": "114894 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 353,
            "unit": "B/op",
            "extra": "114894 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "114894 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 2544,
            "unit": "ns/op\t     287 B/op\t       7 allocs/op",
            "extra": "457561 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2544,
            "unit": "ns/op",
            "extra": "457561 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 287,
            "unit": "B/op",
            "extra": "457561 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "457561 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 1426,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "851364 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1426,
            "unit": "ns/op",
            "extra": "851364 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "851364 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "851364 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 1050,
            "unit": "ns/op\t     282 B/op\t       7 allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1050,
            "unit": "ns/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 282,
            "unit": "B/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1000000 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 209671,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "5640 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 209671,
            "unit": "ns/op",
            "extra": "5640 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "5640 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "5640 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 270.8,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "4409419 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 270.8,
            "unit": "ns/op",
            "extra": "4409419 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "4409419 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "4409419 times\n4 procs"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "ramius86@users.noreply.github.com",
            "name": "Marco",
            "username": "ramius86"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4a62dea2a4acc802cd45c26b5be77e8aeff717f1",
          "message": "fix(ci): align benchmark workflow Go version to 1.26.12 (#122)\n\nThe benchmark job pins GOTOOLCHAIN=local, so go.mod requiring 1.26.12\nmade go test -bench fail with an empty bench.txt.",
          "timestamp": "2026-12-12T23:41:39+01:00",
          "tree_id": "78b61a26296c83ba250300a4f5908efa465f1899",
          "url": "https://github.com/ramius86/btcservermanager/commit/4a62dea2a4acc802cd45c26b5be77e8aeff717f1"
        },
        "date": 1797115371603,
        "tool": "go",
        "benches": [
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api)",
            "value": 38861,
            "unit": "ns/op\t    4465 B/op\t      70 allocs/op",
            "extra": "31450 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - ns/op",
            "value": 38861,
            "unit": "ns/op",
            "extra": "31450 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - B/op",
            "value": 4465,
            "unit": "B/op",
            "extra": "31450 times\n4 procs"
          },
          {
            "name": "BenchmarkCFAccessMiddleware (btcservermanager/internal/api) - allocs/op",
            "value": 70,
            "unit": "allocs/op",
            "extra": "31450 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api)",
            "value": 35325,
            "unit": "ns/op\t    3592 B/op\t      49 allocs/op",
            "extra": "33207 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - ns/op",
            "value": 35325,
            "unit": "ns/op",
            "extra": "33207 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - B/op",
            "value": 3592,
            "unit": "B/op",
            "extra": "33207 times\n4 procs"
          },
          {
            "name": "BenchmarkJWTParsingOnly (btcservermanager/internal/api) - allocs/op",
            "value": 49,
            "unit": "allocs/op",
            "extra": "33207 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws)",
            "value": 16.87,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "72420328 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - ns/op",
            "value": 16.87,
            "unit": "ns/op",
            "extra": "72420328 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "72420328 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_Match (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "72420328 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws)",
            "value": 246.6,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "4817036 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - ns/op",
            "value": 246.6,
            "unit": "ns/op",
            "extra": "4817036 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "4817036 times\n4 procs"
          },
          {
            "name": "BenchmarkHub_BroadcastSmall (btcservermanager/internal/api/ws) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "4817036 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset)",
            "value": 104924,
            "unit": "ns/op\t   63936 B/op\t     948 allocs/op",
            "extra": "9627 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 104924,
            "unit": "ns/op",
            "extra": "9627 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 63936,
            "unit": "B/op",
            "extra": "9627 times\n4 procs"
          },
          {
            "name": "BenchmarkModPresetExtractor (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 948,
            "unit": "allocs/op",
            "extra": "9627 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset)",
            "value": 60166,
            "unit": "ns/op\t   58040 B/op\t     408 allocs/op",
            "extra": "19912 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - ns/op",
            "value": 60166,
            "unit": "ns/op",
            "extra": "19912 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - B/op",
            "value": 58040,
            "unit": "B/op",
            "extra": "19912 times\n4 procs"
          },
          {
            "name": "BenchmarkModPreset_ExtractOnly (btcservermanager/internal/domain/modpreset) - allocs/op",
            "value": 408,
            "unit": "allocs/op",
            "extra": "19912 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario)",
            "value": 286877,
            "unit": "ns/op\t   61315 B/op\t     718 allocs/op",
            "extra": "3960 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 286877,
            "unit": "ns/op",
            "extra": "3960 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - B/op",
            "value": 61315,
            "unit": "B/op",
            "extra": "3960 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerOutput (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 718,
            "unit": "allocs/op",
            "extra": "3960 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario)",
            "value": 4321,
            "unit": "ns/op\t     505 B/op\t       9 allocs/op",
            "extra": "273572 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - ns/op",
            "value": 4321,
            "unit": "ns/op",
            "extra": "273572 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - B/op",
            "value": 505,
            "unit": "B/op",
            "extra": "273572 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerLine (btcservermanager/internal/domain/scenario) - allocs/op",
            "value": 9,
            "unit": "allocs/op",
            "extra": "273572 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server)",
            "value": 29059,
            "unit": "ns/op\t    6371 B/op\t      85 allocs/op",
            "extra": "40950 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - ns/op",
            "value": 29059,
            "unit": "ns/op",
            "extra": "40950 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - B/op",
            "value": 6371,
            "unit": "B/op",
            "extra": "40950 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_Execute (btcservermanager/internal/domain/server) - allocs/op",
            "value": 85,
            "unit": "allocs/op",
            "extra": "40950 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server)",
            "value": 14021,
            "unit": "ns/op\t    4497 B/op\t      81 allocs/op",
            "extra": "83434 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - ns/op",
            "value": 14021,
            "unit": "ns/op",
            "extra": "83434 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - B/op",
            "value": 4497,
            "unit": "B/op",
            "extra": "83434 times\n4 procs"
          },
          {
            "name": "BenchmarkConfigGenerator_GenerateReforger (btcservermanager/internal/domain/server) - allocs/op",
            "value": 81,
            "unit": "allocs/op",
            "extra": "83434 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server)",
            "value": 78771,
            "unit": "ns/op\t  332152 B/op\t       8 allocs/op",
            "extra": "15718 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - ns/op",
            "value": 78771,
            "unit": "ns/op",
            "extra": "15718 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - B/op",
            "value": 332152,
            "unit": "B/op",
            "extra": "15718 times\n4 procs"
          },
          {
            "name": "BenchmarkGetLinesFromEnd (btcservermanager/internal/domain/server) - allocs/op",
            "value": 8,
            "unit": "allocs/op",
            "extra": "15718 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server)",
            "value": 4179,
            "unit": "ns/op\t    3072 B/op\t       1 allocs/op",
            "extra": "279465 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 4179,
            "unit": "ns/op",
            "extra": "279465 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - B/op",
            "value": 3072,
            "unit": "B/op",
            "extra": "279465 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Marshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "279465 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server)",
            "value": 19783,
            "unit": "ns/op\t    1424 B/op\t      12 allocs/op",
            "extra": "60742 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - ns/op",
            "value": 19783,
            "unit": "ns/op",
            "extra": "60742 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - B/op",
            "value": 1424,
            "unit": "B/op",
            "extra": "60742 times\n4 procs"
          },
          {
            "name": "BenchmarkServerJSON_Unmarshal (btcservermanager/internal/domain/server) - allocs/op",
            "value": 12,
            "unit": "allocs/op",
            "extra": "60742 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server)",
            "value": 1882,
            "unit": "ns/op\t    1608 B/op\t      33 allocs/op",
            "extra": "632184 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - ns/op",
            "value": 1882,
            "unit": "ns/op",
            "extra": "632184 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - B/op",
            "value": 1608,
            "unit": "B/op",
            "extra": "632184 times\n4 procs"
          },
          {
            "name": "BenchmarkPBOWriter (btcservermanager/internal/domain/server) - allocs/op",
            "value": 33,
            "unit": "allocs/op",
            "extra": "632184 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server)",
            "value": 571.9,
            "unit": "ns/op\t      48 B/op\t       1 allocs/op",
            "extra": "2093258 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 571.9,
            "unit": "ns/op",
            "extra": "2093258 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - B/op",
            "value": 48,
            "unit": "B/op",
            "extra": "2093258 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "2093258 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server)",
            "value": 10.19,
            "unit": "ns/op\t       0 B/op\t       0 allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - ns/op",
            "value": 10.19,
            "unit": "ns/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - B/op",
            "value": 0,
            "unit": "B/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseReforgerStatLine_IgnoredLine (btcservermanager/internal/domain/server) - allocs/op",
            "value": 0,
            "unit": "allocs/op",
            "extra": "100000000 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 27539,
            "unit": "ns/op\t    1318 B/op\t      29 allocs/op",
            "extra": "43760 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 27539,
            "unit": "ns/op",
            "extra": "43760 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 1318,
            "unit": "B/op",
            "extra": "43760 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 29,
            "unit": "allocs/op",
            "extra": "43760 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd)",
            "value": 10751,
            "unit": "ns/op\t     353 B/op\t       7 allocs/op",
            "extra": "104620 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 10751,
            "unit": "ns/op",
            "extra": "104620 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 353,
            "unit": "B/op",
            "extra": "104620 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/AppProgress (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "104620 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd)",
            "value": 2543,
            "unit": "ns/op\t     287 B/op\t       7 allocs/op",
            "extra": "461232 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 2543,
            "unit": "ns/op",
            "extra": "461232 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 287,
            "unit": "B/op",
            "extra": "461232 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModSuccess (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "461232 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd)",
            "value": 1394,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "848769 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 1394,
            "unit": "ns/op",
            "extra": "848769 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "848769 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/SelfUpdate (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "848769 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd)",
            "value": 997,
            "unit": "ns/op\t     284 B/op\t       7 allocs/op",
            "extra": "1205008 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - ns/op",
            "value": 997,
            "unit": "ns/op",
            "extra": "1205008 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - B/op",
            "value": 284,
            "unit": "B/op",
            "extra": "1205008 times\n4 procs"
          },
          {
            "name": "BenchmarkParseProgress_Table/ModError (btcservermanager/internal/domain/steamcmd) - allocs/op",
            "value": 7,
            "unit": "allocs/op",
            "extra": "1205008 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop)",
            "value": 224566,
            "unit": "ns/op\t   24000 B/op\t    1000 allocs/op",
            "extra": "5044 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 224566,
            "unit": "ns/op",
            "extra": "5044 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - B/op",
            "value": 24000,
            "unit": "B/op",
            "extra": "5044 times\n4 procs"
          },
          {
            "name": "BenchmarkDirectoryToLowercase_Dry (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1000,
            "unit": "allocs/op",
            "extra": "5044 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop)",
            "value": 264.6,
            "unit": "ns/op\t      64 B/op\t       1 allocs/op",
            "extra": "4463991 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - ns/op",
            "value": 264.6,
            "unit": "ns/op",
            "extra": "4463991 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - B/op",
            "value": 64,
            "unit": "B/op",
            "extra": "4463991 times\n4 procs"
          },
          {
            "name": "BenchmarkPathNormalization (btcservermanager/internal/domain/workshop) - allocs/op",
            "value": 1,
            "unit": "allocs/op",
            "extra": "4463991 times\n4 procs"
          }
        ]
      }
    ]
  }
}