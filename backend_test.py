import requests
import sys
from datetime import datetime

class NewsCopAPITester:
    def __init__(self, base_url="https://ai-news-hub-80.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_article_id = None
        self.test_article_slug = None

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}{endpoint}"
        req_headers = {'Content-Type': 'application/json'}
        if headers:
            req_headers.update(headers)
        if self.token and endpoint.startswith('/admin'):
            req_headers['Authorization'] = f'Bearer {self.token}'

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=req_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=req_headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=req_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=req_headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    return success, response.json()
                except:
                    return success, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    print(f"   Response: {response.text[:200]}")
                except:
                    pass
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_health(self):
        """Test health endpoint"""
        return self.run_test("Health Check", "GET", "/health", 200)

    def test_categories(self):
        """Test categories endpoint"""
        success, response = self.run_test("List Categories", "GET", "/categories", 200)
        if success and 'categories' in response:
            print(f"   Found {len(response['categories'])} categories")
        return success, response

    def test_featured(self):
        """Test featured article endpoint"""
        success, response = self.run_test("Get Featured Article", "GET", "/featured", 200)
        if success and 'slug' in response:
            self.test_article_slug = response['slug']
            print(f"   Featured article slug: {self.test_article_slug}")
        return success, response

    def test_list_articles(self):
        """Test list articles endpoint"""
        success, response = self.run_test("List Articles", "GET", "/articles?limit=5", 200)
        if success and 'items' in response:
            print(f"   Found {len(response['items'])} articles")
            if response['items']:
                self.test_article_slug = response['items'][0]['slug']
                print(f"   First article slug: {self.test_article_slug}")
        return success, response

    def test_list_articles_by_category(self):
        """Test list articles by category"""
        categories = ['trending', 'ai-news', 'ai-tools']
        all_success = True
        for cat in categories:
            success, response = self.run_test(
                f"List Articles - {cat}", 
                "GET", 
                f"/articles?category={cat}&limit=3", 
                200
            )
            if success and 'items' in response:
                print(f"   Found {len(response['items'])} articles in {cat}")
            all_success = all_success and success
        return all_success

    def test_get_article(self):
        """Test get single article"""
        if not self.test_article_slug:
            print("⚠️  Skipping - no article slug available")
            return True, {}
        success, response = self.run_test(
            "Get Article by Slug", 
            "GET", 
            f"/articles/{self.test_article_slug}", 
            200
        )
        if success:
            print(f"   Article title: {response.get('title', 'N/A')}")
        return success, response

    def test_related_articles(self):
        """Test related articles endpoint"""
        if not self.test_article_slug:
            print("⚠️  Skipping - no article slug available")
            return True, {}
        success, response = self.run_test(
            "Get Related Articles", 
            "GET", 
            f"/articles/{self.test_article_slug}/related", 
            200
        )
        if success:
            print(f"   Found {len(response)} related articles")
        return success, response

    def test_search(self):
        """Test search endpoint"""
        # Test with valid query
        success1, response1 = self.run_test(
            "Search - 'ai'", 
            "GET", 
            "/search?q=ai&limit=5", 
            200
        )
        if success1 and 'items' in response1:
            print(f"   Found {response1.get('total', 0)} total results for 'ai'")
        
        # Test with no results
        success2, response2 = self.run_test(
            "Search - 'xyznomatch123'", 
            "GET", 
            "/search?q=xyznomatch123", 
            200
        )
        if success2 and 'items' in response2:
            print(f"   Found {len(response2['items'])} results for 'xyznomatch123'")
        
        return success1 and success2

    def test_search_with_category(self):
        """Test search endpoint with category filtering"""
        # Test search with category=ai-tools
        success1, response1 = self.run_test(
            "Search - 'ai' with category=ai-tools", 
            "GET", 
            "/search?q=ai&category=ai-tools", 
            200
        )
        if success1 and 'items' in response1:
            total = response1.get('total', 0)
            print(f"   Found {total} results for 'ai' in ai-tools category")
            # Verify all results are ai-tools
            if response1['items']:
                all_correct = all(item.get('category') == 'ai-tools' for item in response1['items'])
                if all_correct:
                    print(f"   ✓ All results have category='ai-tools'")
                else:
                    print(f"   ✗ Some results have incorrect category")
                    success1 = False
        
        # Test search with category=ai-news
        success2, response2 = self.run_test(
            "Search - 'ai' with category=ai-news", 
            "GET", 
            "/search?q=ai&category=ai-news", 
            200
        )
        if success2 and 'items' in response2:
            total = response2.get('total', 0)
            print(f"   Found {total} results for 'ai' in ai-news category")
        
        # Test search with category=trending
        success3, response3 = self.run_test(
            "Search - 'ai' with category=trending", 
            "GET", 
            "/search?q=ai&category=trending", 
            200
        )
        if success3 and 'items' in response3:
            total = response3.get('total', 0)
            print(f"   Found {total} results for 'ai' in trending category")
        
        # Test search with invalid category (should return 400)
        success4, response4 = self.run_test(
            "Search - 'ai' with invalid category", 
            "GET", 
            "/search?q=ai&category=invalid", 
            400
        )
        if success4:
            print(f"   ✓ Correctly returned 400 for invalid category")
        
        return success1 and success2 and success3 and success4

    def test_newsletter_subscribe(self):
        """Test newsletter subscription"""
        timestamp = datetime.now().strftime('%H%M%S')
        email = f"test_{timestamp}@example.com"
        success, response = self.run_test(
            "Newsletter Subscribe", 
            "POST", 
            "/newsletter/subscribe", 
            200,
            data={"email": email}
        )
        if success:
            print(f"   Message: {response.get('message', 'N/A')}")
        
        # Test duplicate subscription
        success2, response2 = self.run_test(
            "Newsletter Subscribe - Duplicate", 
            "POST", 
            "/newsletter/subscribe", 
            200,
            data={"email": email}
        )
        return success and success2

    def test_contact(self):
        """Test contact form submission"""
        timestamp = datetime.now().strftime('%H%M%S')
        success, response = self.run_test(
            "Contact Form", 
            "POST", 
            "/contact", 
            200,
            data={
                "name": f"Test User {timestamp}",
                "email": f"test_{timestamp}@example.com",
                "message": "This is a test message from automated testing."
            }
        )
        if success:
            print(f"   Message: {response.get('message', 'N/A')}")
        return success, response

    def test_admin_login(self):
        """Test admin login"""
        # Test with wrong credentials
        success_fail, _ = self.run_test(
            "Admin Login - Wrong Credentials", 
            "POST", 
            "/admin/login", 
            401,
            data={"username": "wrong", "password": "wrong"}
        )
        
        # Test with correct credentials
        success, response = self.run_test(
            "Admin Login - Correct Credentials", 
            "POST", 
            "/admin/login", 
            200,
            data={"username": "admin", "password": "newscop2026"}
        )
        if success and 'access_token' in response:
            self.token = response['access_token']
            print(f"   Token received: {self.token[:20]}...")
        return success_fail and success

    def test_admin_me(self):
        """Test admin me endpoint"""
        if not self.token:
            print("⚠️  Skipping - no token available")
            return True, {}
        success, response = self.run_test(
            "Admin Me", 
            "GET", 
            "/admin/me", 
            200
        )
        if success:
            print(f"   Username: {response.get('username', 'N/A')}")
            print(f"   Role: {response.get('role', 'N/A')}")
        return success, response

    def test_admin_list_articles(self):
        """Test admin list articles"""
        if not self.token:
            print("⚠️  Skipping - no token available")
            return True, {}
        success, response = self.run_test(
            "Admin List Articles", 
            "GET", 
            "/admin/articles?limit=5", 
            200
        )
        if success and 'items' in response:
            print(f"   Found {len(response['items'])} articles")
            if response['items']:
                self.test_article_id = response['items'][0]['id']
                print(f"   First article ID: {self.test_article_id}")
        return success, response

    def test_admin_create_article(self):
        """Test admin create article"""
        if not self.token:
            print("⚠️  Skipping - no token available")
            return True, {}
        timestamp = datetime.now().strftime('%H%M%S')
        success, response = self.run_test(
            "Admin Create Article", 
            "POST", 
            "/admin/articles", 
            200,
            data={
                "title": f"Test Article {timestamp}",
                "excerpt": "This is a test article excerpt for automated testing.",
                "content": "This is the full content of the test article. It needs to be at least 20 characters long to pass validation.",
                "category": "ai-news",
                "tags": ["test", "automation"],
                "image_url": "https://images.unsplash.com/photo-1677442136019-21780ecad995",
                "author": "Test Author",
                "reading_time": 3,
                "featured": False,
                "trending": False,
                "published": True
            }
        )
        if success and 'id' in response:
            self.test_article_id = response['id']
            self.test_article_slug = response['slug']
            print(f"   Created article ID: {self.test_article_id}")
            print(f"   Created article slug: {self.test_article_slug}")
        return success, response

    def test_admin_update_article(self):
        """Test admin update article"""
        if not self.token or not self.test_article_id:
            print("⚠️  Skipping - no token or article ID available")
            return True, {}
        success, response = self.run_test(
            "Admin Update Article", 
            "PUT", 
            f"/admin/articles/{self.test_article_id}", 
            200,
            data={
                "title": "Updated Test Article",
                "excerpt": "This excerpt has been updated."
            }
        )
        if success:
            print(f"   Updated article title: {response.get('title', 'N/A')}")
        return success, response

    def test_admin_delete_article(self):
        """Test admin delete article"""
        if not self.token or not self.test_article_id:
            print("⚠️  Skipping - no token or article ID available")
            return True, {}
        success, response = self.run_test(
            "Admin Delete Article", 
            "DELETE", 
            f"/admin/articles/{self.test_article_id}", 
            200
        )
        if success:
            print(f"   Message: {response.get('message', 'N/A')}")
        return success, response

    def test_admin_newsletter(self):
        """Test admin newsletter list"""
        if not self.token:
            print("⚠️  Skipping - no token available")
            return True, {}
        success, response = self.run_test(
            "Admin Newsletter List", 
            "GET", 
            "/admin/newsletter", 
            200
        )
        if success:
            print(f"   Found {len(response)} newsletter subscribers")
        return success, response

    def test_admin_contacts(self):
        """Test admin contacts list"""
        if not self.token:
            print("⚠️  Skipping - no token available")
            return True, {}
        success, response = self.run_test(
            "Admin Contacts List", 
            "GET", 
            "/admin/contacts", 
            200
        )
        if success:
            print(f"   Found {len(response)} contact messages")
        return success, response

    def test_admin_upload_image(self):
        """Test admin image upload endpoint"""
        if not self.token:
            print("⚠️  Skipping - no token available")
            return True, {}
        
        # Test with unsupported file type (should fail with 400)
        print(f"\n🔍 Testing Admin Upload Image - Unsupported Type...")
        url = f"{self.base_url}/admin/upload"
        headers = {'Authorization': f'Bearer {self.token}'}
        
        # Create a fake text file
        files = {'file': ('test.txt', b'test content', 'text/plain')}
        try:
            response = requests.post(url, files=files, headers=headers, timeout=10)
            self.tests_run += 1
            if response.status_code == 400:
                self.tests_passed += 1
                print(f"✅ Passed - Correctly rejected unsupported file type (400)")
            else:
                print(f"❌ Failed - Expected 400, got {response.status_code}")
        except Exception as e:
            self.tests_run += 1
            print(f"❌ Failed - Error: {str(e)}")
        
        # Test without token (should fail with 401)
        print(f"\n🔍 Testing Admin Upload Image - No Token...")
        files = {'file': ('test.jpg', b'\xff\xd8\xff\xe0', 'image/jpeg')}
        try:
            response = requests.post(url, files=files, timeout=10)
            self.tests_run += 1
            if response.status_code == 401:
                self.tests_passed += 1
                print(f"✅ Passed - Correctly rejected request without token (401)")
            else:
                print(f"❌ Failed - Expected 401, got {response.status_code}")
        except Exception as e:
            self.tests_run += 1
            print(f"❌ Failed - Error: {str(e)}")
        
        # Test with valid small JPEG (should succeed)
        print(f"\n🔍 Testing Admin Upload Image - Valid JPEG...")
        # Minimal valid JPEG header
        jpeg_data = b'\xff\xd8\xff\xe0\x00\x10JFIF\x00\x01\x01\x00\x00\x01\x00\x01\x00\x00\xff\xd9'
        files = {'file': ('test.jpg', jpeg_data, 'image/jpeg')}
        try:
            response = requests.post(url, files=files, headers=headers, timeout=10)
            self.tests_run += 1
            if response.status_code == 200:
                data = response.json()
                if 'image_url' in data and data['image_url'].startswith('data:image/jpeg;base64,'):
                    self.tests_passed += 1
                    print(f"✅ Passed - Image uploaded successfully")
                    print(f"   Image URL starts with: {data['image_url'][:50]}...")
                    print(f"   Size: {data.get('size', 'N/A')} bytes")
                    print(f"   Content type: {data.get('content_type', 'N/A')}")
                else:
                    print(f"❌ Failed - Response missing image_url or incorrect format")
            else:
                print(f"❌ Failed - Expected 200, got {response.status_code}")
                print(f"   Response: {response.text[:200]}")
        except Exception as e:
            self.tests_run += 1
            print(f"❌ Failed - Error: {str(e)}")
        
        return True

    def test_priority_sorting(self):
        """Test article priority sorting"""
        if not self.token:
            print("⚠️  Skipping - no token available")
            return True, {}
        
        timestamp = datetime.now().strftime('%H%M%S%f')
        created_ids = []
        
        # Create 3 articles with different priorities
        print(f"\n🔍 Testing Priority Sorting - Creating test articles...")
        
        for priority, title_suffix in [(2, "Second"), (1, "First"), (0, "No Priority")]:
            success, response = self.run_test(
                f"Create Article - Priority {priority}", 
                "POST", 
                "/admin/articles", 
                200,
                data={
                    "title": f"Priority Test {title_suffix} {timestamp}",
                    "excerpt": f"Test article with priority {priority}",
                    "content": "This is test content for priority sorting validation.",
                    "category": "ai-news",
                    "tags": ["test", "priority"],
                    "priority": priority,
                    "published": True
                }
            )
            if success and 'id' in response:
                created_ids.append(response['id'])
                print(f"   Created article with priority {priority}: {response['id']}")
        
        # Fetch articles from ai-news category and verify sorting
        print(f"\n🔍 Testing Priority Sorting - Verifying order...")
        success, response = self.run_test(
            "List Articles - AI News (Priority Sort)", 
            "GET", 
            "/articles?category=ai-news&limit=20", 
            200
        )
        
        if success and 'items' in response:
            items = response['items']
            # Find our test articles
            test_articles = [a for a in items if a['id'] in created_ids]
            if len(test_articles) == 3:
                priorities = [a.get('priority', 0) for a in test_articles]
                print(f"   Found test articles with priorities: {priorities}")
                # Priority 1 should come first, then 2, then 0
                if priorities[0] == 1 and priorities[1] == 2 and priorities[2] == 0:
                    print(f"✅ Priority sorting is correct (1, 2, 0)")
                else:
                    print(f"❌ Priority sorting is incorrect. Expected [1, 2, 0], got {priorities}")
            else:
                print(f"⚠️  Could not find all test articles in response")
        
        # Cleanup - delete test articles
        print(f"\n🔍 Cleaning up test articles...")
        for article_id in created_ids:
            self.run_test(
                f"Delete Test Article", 
                "DELETE", 
                f"/admin/articles/{article_id}", 
                200
            )
        
        return True

    def test_view_tracking(self):
        """Test article view tracking"""
        # Get an article slug first
        success, response = self.run_test(
            "Get Article for View Tracking", 
            "GET", 
            "/articles?limit=1", 
            200
        )
        
        if not success or not response.get('items'):
            print("⚠️  No articles available for view tracking test")
            return True
        
        slug = response['items'][0]['slug']
        initial_views = response['items'][0].get('views', 0)
        print(f"   Article slug: {slug}")
        print(f"   Initial views: {initial_views}")
        
        # Call the article endpoint 3 times
        print(f"\n🔍 Testing View Tracking - Calling article 3 times...")
        for i in range(3):
            success, article_response = self.run_test(
                f"Get Article - Call {i+1}", 
                "GET", 
                f"/articles/{slug}", 
                200
            )
            if success:
                current_views = article_response.get('views', 0)
                print(f"   After call {i+1}: views = {current_views}")
        
        # Verify views increased
        if success:
            final_views = article_response.get('views', 0)
            if final_views >= initial_views + 3:
                print(f"✅ View tracking working - views increased from {initial_views} to {final_views}")
            else:
                print(f"❌ View tracking may not be working - expected at least {initial_views + 3}, got {final_views}")
        
        return True

    def test_admin_analytics(self):
        """Test admin analytics endpoint"""
        if not self.token:
            print("⚠️  Skipping - no token available")
            return True, {}
        
        success, response = self.run_test(
            "Admin Analytics", 
            "GET", 
            "/admin/analytics", 
            200
        )
        
        if success:
            # Verify required fields
            required_fields = ['total_views', 'total_articles', 'newsletter_subscribers', 
                             'contact_messages', 'by_category', 'top_articles']
            missing_fields = [f for f in required_fields if f not in response]
            
            if not missing_fields:
                print(f"✅ All required fields present")
                print(f"   Total views: {response['total_views']}")
                print(f"   Total articles: {response['total_articles']}")
                print(f"   Newsletter subscribers: {response['newsletter_subscribers']}")
                print(f"   Contact messages: {response['contact_messages']}")
                print(f"   Categories: {list(response['by_category'].keys())}")
                print(f"   Top articles count: {len(response['top_articles'])}")
                
                # Verify by_category structure
                for cat, data in response['by_category'].items():
                    if 'count' not in data or 'views' not in data:
                        print(f"   ⚠️  Category {cat} missing count or views")
                
                # Verify top_articles structure
                if response['top_articles']:
                    first_article = response['top_articles'][0]
                    required_article_fields = ['id', 'title', 'slug', 'category', 'views']
                    missing_article_fields = [f for f in required_article_fields if f not in first_article]
                    if missing_article_fields:
                        print(f"   ⚠️  Top article missing fields: {missing_article_fields}")
            else:
                print(f"❌ Missing required fields: {missing_fields}")
        
        return success, response

def main():
    print("=" * 60)
    print("NewsCop Backend API Testing")
    print("=" * 60)
    
    tester = NewsCopAPITester()
    
    # Public endpoints
    print("\n" + "=" * 60)
    print("PUBLIC ENDPOINTS")
    print("=" * 60)
    
    tester.test_health()
    tester.test_categories()
    tester.test_featured()
    tester.test_list_articles()
    tester.test_list_articles_by_category()
    tester.test_get_article()
    tester.test_related_articles()
    tester.test_search()
    tester.test_search_with_category()
    tester.test_newsletter_subscribe()
    tester.test_contact()
    
    # Admin endpoints
    print("\n" + "=" * 60)
    print("ADMIN ENDPOINTS")
    print("=" * 60)
    
    tester.test_admin_login()
    tester.test_admin_me()
    tester.test_admin_list_articles()
    tester.test_admin_create_article()
    tester.test_admin_update_article()
    tester.test_admin_delete_article()
    tester.test_admin_newsletter()
    tester.test_admin_contacts()
    
    # New features testing
    print("\n" + "=" * 60)
    print("NEW FEATURES TESTING")
    print("=" * 60)
    
    tester.test_admin_upload_image()
    tester.test_priority_sorting()
    tester.test_view_tracking()
    tester.test_admin_analytics()
    
    # Print results
    print("\n" + "=" * 60)
    print("TEST RESULTS")
    print("=" * 60)
    print(f"📊 Tests passed: {tester.tests_passed}/{tester.tests_run}")
    success_rate = (tester.tests_passed / tester.tests_run * 100) if tester.tests_run > 0 else 0
    print(f"📈 Success rate: {success_rate:.1f}%")
    
    if tester.tests_passed == tester.tests_run:
        print("\n✅ All tests passed!")
        return 0
    else:
        print(f"\n⚠️  {tester.tests_run - tester.tests_passed} test(s) failed")
        return 1

if __name__ == "__main__":
    sys.exit(main())
