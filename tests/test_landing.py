import unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
class LandingTests(unittest.TestCase):
    def test_fitment_action_is_a_real_local_preparation_form(self):
        text=(ROOT/'index.html').read_text()
        self.assertNotIn('data-placeholder',text,'Fitment CTA still points to a placeholder')
        self.assertIn('id="fitment-form"',text)
        self.assertIn('id="brief-output"',text)
        self.assertIn('not submitted',text.lower())
    def test_no_script_cannot_submit_rider_details_to_a_server(self):
        text=(ROOT/'index.html').read_text()
        self.assertRegex(text,r'<button[^>]+id="create-brief"[^>]+disabled')
    def test_photograph_dimensions_match_the_real_assets(self):
        text=(ROOT/'index.html').read_text()
        self.assertTrue('width="980" height="1417"' in text,'Top photo intrinsic dimensions are wrong')
        self.assertTrue('width="940" height="1512"' in text,'Underside photo intrinsic dimensions are wrong')
    def test_light_panel_uses_dark_focus_outline(self):
        css=(ROOT/'landing.css').read_text()
        self.assertTrue('.product-stage :is(a,button):focus-visible{outline-color:var(--ink)}' in css)
    def test_failed_bike_restores_visible_recovery(self):
        css=(ROOT/'landing.css').read_text()
        self.assertTrue('.rig--failed .rig-fallback{display:flex}' in css)
    def test_generated_brief_focus_is_not_kept_offscreen(self):
        js=(ROOT/'landing.js').read_text()
        self.assertNotIn('output.focus({preventScroll:true})',js)
if __name__=='__main__':unittest.main()
