"""
ASGI config for apex_attire project.
"""

import os

from django.core.asgi import get_asgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'apex_attire.settings')

application = get_asgi_application()
