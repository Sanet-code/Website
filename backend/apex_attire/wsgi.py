"""
WSGI config for apex_attire project.
"""

import os

from django.core.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'apex_attire.settings')

application = get_wsgi_application()
