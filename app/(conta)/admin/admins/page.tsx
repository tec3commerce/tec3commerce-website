'use client';

import { useCallback, useEffect, useState } from 'react';
import { ApiError } from '@/lib/api';
import { adminAccessStatus, adminUsers, formatDate, type AdminUser } from '@/lib/admin';
import ConfirmDialog from '@/components/admin/ConfirmDialog';
import form from '@/components/auth/form.module.css';
import portal from '@/components/auth/portal.module.css';
import styles from '@/components/admin/admin.module.css';

type Field = 'name' | 'email';

/** Aba Admin: quem tem acesso ao painel, criar um acesso novo, reenviar convite e remover/reativar. */
export default function Page() {
  const [admins, setAdmins] = useState<AdminUser[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [saving, setSaving] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<Field, string>>>({});
  const [formError, setFormError] = useState<string | null>(null);

  const [toggling, setToggling] = useState<AdminUser | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(() => {
    adminUsers
      .list()
      .then((list) => {
        setAdmins(list);
        setError(null);
      })
      .catch((err: Error) => setError(err.message));
  }, []);

  useEffect(load, [load]);

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFieldErrors({});
    setFormError(null);
    setNotice(null);
    try {
      const created = await adminUsers.create({ name, email });
      setName('');
      setEmail('');
      setNotice(`Acesso criado. ${created.name} recebeu um convite em ${created.email} para criar a senha.`);
      load();
    } catch (err) {
      if (err instanceof ApiError && err.issues.length) {
        setFieldErrors(Object.fromEntries(err.issues.map((i) => [i.path.slice(1), i.message])));
      } else if (err instanceof ApiError && err.code === 'EMAIL_IN_USE') {
        setFieldErrors({ email: err.message });
      } else {
        setFormError((err as Error).message);
      }
    } finally {
      setSaving(false);
    }
  }

  async function onInvite(a: AdminUser) {
    setBusyId(a.id);
    setNotice(null);
    setError(null);
    try {
      await adminUsers.invite(a.id);
      setNotice(`Convite reenviado para ${a.email}.`);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusyId(null);
    }
  }

  async function onToggle() {
    if (!toggling) return;
    setBusyId(toggling.id);
    setNotice(null);
    setError(null);
    try {
      const updated = await adminUsers.setActive(toggling.id, !toggling.active);
      setNotice(updated.active ? `Acesso de ${updated.name} reativado.` : `Acesso de ${updated.name} removido.`);
      load();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusyId(null);
      setToggling(null);
    }
  }

  function field(id: Field, label: string, value: string, set: (v: string) => void, type = 'text') {
    const err = fieldErrors[id];
    return (
      <div className={form.field}>
        <label htmlFor={`admin-${id}`} className={form.label}>
          {label}
        </label>
        <input
          id={`admin-${id}`}
          type={type}
          className={form.input}
          value={value}
          onChange={(e) => set(e.target.value)}
          aria-invalid={!!err}
          aria-describedby={err ? `admin-${id}-err` : undefined}
          autoComplete="off"
          required
        />
        {err && (
          <span id={`admin-${id}-err`} className={styles.fieldError}>
            {err}
          </span>
        )}
      </div>
    );
  }

  return (
    <>
      <span className={portal.eyebrow}>Admin</span>
      <h1 className={portal.title}>Acessos de admin</h1>
      <p className={portal.lead}>
        Quem entra no painel. O novo admin recebe um convite por e-mail para criar a própria senha.
      </p>

      <form className={styles.panel} onSubmit={onCreate} noValidate>
        <h2 className={styles.panelTitle}>Novo admin</h2>
        <div className={styles.grid}>
          <div className={styles.col3}>{field('name', 'Nome', name, setName)}</div>
          <div className={styles.col3}>{field('email', 'E-mail', email, setEmail, 'email')}</div>
        </div>
        {formError && (
          <p className={styles.formAlert} role="alert">
            {formError}
          </p>
        )}
        <div className={styles.formActions}>
          <button type="submit" className={styles.primary} disabled={saving}>
            {saving ? 'Criando…' : 'Criar acesso e enviar convite'}
          </button>
        </div>
      </form>

      {notice && (
        <p className={form.success} role="status">
          {notice}
        </p>
      )}
      {error && (
        <p className={styles.formAlert} role="alert">
          {error}
        </p>
      )}

      <div className={styles.tableWrap}>
        {!admins ? (
          <p className={styles.empty}>Carregando…</p>
        ) : (
          <table className={styles.table}>
            <thead>
              <tr>
                <th className={styles.th}>Admin</th>
                <th className={styles.th}>Situação</th>
                <th className={styles.th}>Último acesso</th>
                <th className={styles.th}>
                  <span className={styles.srOnly}>Ações</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {admins.map((a) => {
                const st = adminAccessStatus(a);
                return (
                  <tr key={a.id} className={styles.row}>
                    <td className={styles.td}>
                      {a.name}
                      {a.isYou && ' (você)'}
                      <span className={styles.sub}>{a.email}</span>
                    </td>
                    <td className={styles.td}>
                      <span className={styles[st.tone]}>{st.label}</span>
                    </td>
                    <td className={styles.td}>{a.lastLoginAt ? formatDate(a.lastLoginAt, true) : '—'}</td>
                    <td className={styles.td}>
                      <div className={styles.rowActions}>
                        {a.active && !a.hasPassword && (
                          <button
                            type="button"
                            className={styles.ghost}
                            disabled={busyId === a.id}
                            onClick={() => onInvite(a)}
                          >
                            Reenviar convite
                          </button>
                        )}
                        {!a.isYou && (
                          <button
                            type="button"
                            className={a.active ? styles.dangerGhost : styles.ghost}
                            disabled={busyId === a.id}
                            onClick={() => setToggling(a)}
                          >
                            {a.active ? 'Remover acesso' : 'Reativar'}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      <ConfirmDialog
        open={!!toggling}
        title={toggling?.active ? 'Remover acesso de admin?' : 'Reativar acesso de admin?'}
        confirmLabel={toggling?.active ? 'Remover acesso' : 'Reativar'}
        danger={toggling?.active}
        busy={!!toggling && busyId === toggling.id}
        onConfirm={onToggle}
        onCancel={() => setToggling(null)}
      >
        {toggling?.active ? (
          <p>
            {toggling.name} ({toggling.email}) não vai mais conseguir entrar no painel. As sessões abertas são
            encerradas. Dá para reativar depois.
          </p>
        ) : (
          <p>
            {toggling?.name} ({toggling?.email}) volta a entrar no painel com a senha que já tinha.
          </p>
        )}
      </ConfirmDialog>
    </>
  );
}
