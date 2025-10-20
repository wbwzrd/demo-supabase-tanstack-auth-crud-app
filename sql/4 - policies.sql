-- 3) Recreate RLS policies without recursion

-- Read: users can see their own row; admins can see all rows
CREATE POLICY "read own or admin" ON public.user_roles
FOR SELECT
TO authenticated
USING (
  auth.uid() = user_id
  OR public.is_admin(auth.uid())
);

-- Write: only admins can insert/update/delete roles
CREATE POLICY "admin manage roles" ON public.user_roles
FOR ALL
TO authenticated
USING (public.is_admin(auth.uid()))
WITH CHECK (public.is_admin(auth.uid()));