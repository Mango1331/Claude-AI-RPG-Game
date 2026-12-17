# tools/p0 – historisch

Forschungswerkzeuge der P0-Spikes (S0–S3, Runtime-V4-Planung, Läufe vom 27.09.). Sie sind **historisch** und werden
nicht gepflegt: Sie gehören nicht zur Testarchitektur 2.0 (`tools/test_profile.mjs`, `tests/suite.json`) und laufen in
keinem Profil.

Seit der Codekonsolidierung .305 (Etappe 1, V3-Pipeline entfernt) lädt der Interpreter-Arm von `s1_interpreter.mjs`
nicht mehr. Er wird bewusst nicht repariert. Die übrigen Skripte sind ebenfalls nicht gegen den heutigen Produktstand
geprüft.

Neue Messungen gehören nicht hierher, sondern in die aktuellen Werkzeuge unter `tools/` und die Testprofile.
