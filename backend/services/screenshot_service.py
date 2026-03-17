import base64
from typing import Optional
from playwright.async_api import async_playwright
import logging

logger = logging.getLogger(__name__)

class ScreenshotService:
    async def capture(self, url: str) -> Optional[str]:
        if not url.startswith("http://") and not url.startswith("https://"):
            url = f"http://{url}"

        try:
            async with async_playwright() as p:
                browser = await p.chromium.launch(headless=True)
                context = await browser.new_context(
                    user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
                    viewport={"width": 1280, "height": 800},
                    java_script_enabled=True,
                    ignore_https_errors=True
                )
                page = await context.new_page()
                await page.goto(url, wait_until="networkidle", timeout=8000)
                screenshot_bytes = await page.screenshot(type="jpeg", quality=60)
                await browser.close()
                base64_img = base64.b64encode(screenshot_bytes).decode('utf-8')
                return f"data:image/jpeg;base64,{base64_img}"
        except Exception as e:
            logger.error(f"Screenshot capture failed for {url}: {str(e)}")
            return None
