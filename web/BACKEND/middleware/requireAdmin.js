async function requireAdmin(req, res, next) {
  const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const isAdmin = req.user.role === 'admin'
    || Boolean(adminEmail && String(req.user.email || '').trim().toLowerCase() === adminEmail);

  if (!isAdmin) {
    return res.status(403).json({ erro: 'Somente administradores podem alterar questões.' });
  }

  req.user.role = 'admin';
  return next();
}

module.exports = requireAdmin;
