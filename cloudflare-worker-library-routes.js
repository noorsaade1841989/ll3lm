/* ==========================================================================
   مسارات المزامنة السحابية لكتب المكتبة المضافة (Cloudflare Worker Patch)
   طريقة التفعيل الاختيارية لإلغاء رفع custom-books.js يدوياً على الاستضافة:
   ١. تأكدي من ربط مساحة KV باسم AL3LM_KV (أو نفس الـ KV المستخدم للحسابات) في إعدادات العامل al-3lm-tutor.
   ٢. أضيفي الشروط الثلاثة التالية داخل دالة معالجة طلبات POST JSON في ملف العامل (worker.js):
   ========================================================================== */

async function handleLibraryCustomBooksRoutes(body, env, corsHeaders) {
    const kv = env.AL3LM_KV || env.USERS_KV || env.KV;
    if (!kv) {
        return new Response(JSON.stringify({ ok: false, error: 'KV_NOT_BOUND' }), {
            status: 503,
            headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' }
        });
    }

    const INDEX_KEY = 'library_custom_books_index_v1';

    // ١. جلب قائمة الكتب المضافة لجميع زوار المنصة تلقائياً
    if (body.action === 'list_library_custom_books') {
        const indexRaw = await kv.get(INDEX_KEY);
        const ids = indexRaw ? JSON.parse(indexRaw) : [];
        const books = [];
        for (const id of ids) {
            const bRaw = await kv.get('lib_book::' + id);
            if (bRaw) {
                try { books.push(JSON.parse(bRaw)); } catch (_) {}
            }
        }
        return new Response(JSON.stringify({ ok: true, books }), {
            status: 200,
            headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' }
        });
    }

    // ٢. حفظ أو تحديث كتاب مضاف من وضع الإدارة
    if (body.action === 'save_library_custom_book') {
        // التحقق من صلاحية الإدارة عبر نفس متغيرات العامل السحابي
        const adminPass = env.ADMIN_GATE1_PASSWORD || env.OWNER_PASSWORD || '';
        if (adminPass && body.adminSecret && body.adminSecret !== adminPass) {
            return new Response(JSON.stringify({ ok: false, error: 'UNAUTHORIZED' }), {
                status: 403,
                headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' }
            });
        }
        const book = body.book;
        if (!book || !book.seriesId) {
            return new Response(JSON.stringify({ ok: false, error: 'INVALID_BOOK' }), {
                status: 400,
                headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' }
            });
        }
        await kv.put('lib_book::' + book.seriesId, JSON.stringify(book));
        const indexRaw = await kv.get(INDEX_KEY);
        const ids = indexRaw ? JSON.parse(indexRaw) : [];
        if (!ids.includes(book.seriesId)) {
            ids.push(book.seriesId);
            await kv.put(INDEX_KEY, JSON.stringify(ids));
        }
        return new Response(JSON.stringify({ ok: true, seriesId: book.seriesId }), {
            status: 200,
            headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' }
        });
    }

    // ٣. حذف كتاب مضاف من وضع الإدارة
    if (body.action === 'delete_library_custom_book') {
        const sId = String(body.seriesId || '');
        if (sId) {
            await kv.delete('lib_book::' + sId);
            const indexRaw = await kv.get(INDEX_KEY);
            const ids = (indexRaw ? JSON.parse(indexRaw) : []).filter(x => x !== sId);
            await kv.put(INDEX_KEY, JSON.stringify(ids));
        }
        return new Response(JSON.stringify({ ok: true }), {
            status: 200,
            headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' }
        });
    }

    return null;
}
