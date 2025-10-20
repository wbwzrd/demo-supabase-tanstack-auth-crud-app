-- 2) Create a SECURITY DEFINER helper that checks admin without triggering RLS recursion
CREATE OR REPLACE FUNCTION public.is_admin(uid uuid)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = uid AND role = 'admin'
  );
END;
$$;

-- Ensure the function owner can bypass RLS (typically the table owner/postgres)
ALTER FUNCTION public.is_admin(uuid) OWNER TO postgres;

-- Allow authenticated users to call it
GRANT EXECUTE ON FUNCTION public.is_admin(uuid) TO authenticated;