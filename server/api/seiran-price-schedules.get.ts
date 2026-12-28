// 表示の確認用。すぐに取り消す
export default defineEventHandler(() => {
  throw createError({ statusCode: 503, message: 'test' });
});
