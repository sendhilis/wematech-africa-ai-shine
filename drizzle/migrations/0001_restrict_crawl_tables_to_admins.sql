DROP POLICY IF EXISTS "Authenticated users can view artifacts" ON public.crawl_artifacts;
CREATE POLICY "Admins can view artifacts"
ON public.crawl_artifacts FOR SELECT
TO authenticated
USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));

DROP POLICY IF EXISTS "Authenticated users can view crawl runs" ON public.crawl_runs;
CREATE POLICY "Admins can view crawl runs"
ON public.crawl_runs FOR SELECT
TO authenticated
USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));