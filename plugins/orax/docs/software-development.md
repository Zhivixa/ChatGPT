# Software Development

[← ORAX User Guide](README.md)

**Status:** Module guidance implemented in source; live activation and execution acceptance pending. These examples describe intended engineering workflows; actual execution requires the module, authorized repository access and available development/test tools. No Workspace installation or registration check is required for standalone projects, including organization-owned repositories. Only a positive subject-specific Workspace trigger selects the optional adapter.

## Understand, build and review

| English | Español | <span lang="fa" dir="rtl">فارسی</span> |
| :--- | :--- | ---: |
| Let's open the LedgerFlow repository. What stack does it use, and where did we leave off? | Abramos el repositorio de LedgerFlow. ¿Qué tecnologías usa y dónde nos quedamos? | <span lang="fa" dir="rtl">بیایم <span dir="ltr">Repository</span> پروژه <span dir="ltr">LedgerFlow</span> رو باز کنیم. از چه تکنولوژی‌هایی استفاده می‌کنه و کجا مونده بودیم؟</span> |
| I want to add invoice search. Check whether we already have something similar before we design it. | Quiero añadir búsqueda de facturas. Comprueba si ya tenemos algo parecido antes de diseñarla. | <span lang="fa" dir="rtl">می‌خوام جستجوی فاکتور اضافه کنیم. قبل از طراحی ببین چیزی شبیهش داریم یا نه.</span> |
| How would you fit this into our existing architecture? Show me the smallest sensible change. | ¿Cómo encajarías esto en nuestra arquitectura actual? Muéstrame el cambio mínimo razonable. | <span lang="fa" dir="rtl">به نظرت اینو چطور تو معماری فعلی جا بدیم؟ کمترین تغییر منطقی رو بهم نشون بده.</span> |
| That approach looks good. Implement it on a separate branch and follow our coding conventions. | Me gusta ese enfoque. Impleméntalo en una rama aparte y sigue nuestras convenciones de código. | <span lang="fa" dir="rtl">این روش خوبه. روی یه <span dir="ltr">Branch</span> جدا پیاده‌اش کن و استانداردهای کدنویسی خودمون رو رعایت کن.</span> |
| Can you review the changes for database, security and performance problems? | ¿Puedes revisar los cambios para detectar problemas de base de datos, seguridad y rendimiento? | <span lang="fa" dir="rtl">می‌تونی تغییرات رو از نظر دیتابیس، امنیت و <span dir="ltr">Performance</span> بررسی کنی؟</span> |
| Run the available tests and tell me exactly what passed, failed or couldn't run. | Ejecuta las pruebas disponibles y dime qué pasó, qué falló y qué no se pudo ejecutar. | <span lang="fa" dir="rtl">تست‌هایی که می‌تونی اجرا کن و دقیق بگو کدوما پاس شدن، کدوما شکست خوردن و کدوما اجرا نشدن.</span> |
| Check our dependencies and CI/CD workflow. Show me what needs fixing before release. | Revisa las dependencias y el flujo de CI/CD. Muéstrame qué hay que corregir antes de publicar. | <span lang="fa" dir="rtl"><span dir="ltr">Dependency</span>ها و <span dir="ltr">CI</span>/<span dir="ltr">CD</span> رو بررسی کن. بگو قبل از <span dir="ltr">Release</span> چی باید اصلاح بشه.</span> |
| Prepare a pull request with the changes, test evidence and remaining risks. Don't merge it yet. | Prepara una solicitud de cambios con los cambios, las pruebas y los riesgos pendientes. No la fusiones todavía. | <span lang="fa" dir="rtl">یه <span dir="ltr">Pull Request</span> با تغییرات، نتیجه تست‌ها و ریسک‌های باقی‌مونده آماده کن. فعلاً <span dir="ltr">Merge</span> نکن.</span> |
