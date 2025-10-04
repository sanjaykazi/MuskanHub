/**
 * Promotional Dashboard UI
 * Displays comprehensive analytics for brand partnerships and collaborations
 */

class PromotionalDashboard {
    constructor() {
        this.analytics = null;
        this.isVisible = false;
        this.setupEventListeners();
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        // Listen for YouTube data updates
        window.addEventListener('youtubeDataUpdated', async (event) => {
            if (window.youtubeManager && window.youtubeManager.api) {
                await this.loadAnalytics();
            }
        });

        // Listen for dashboard toggle
        document.addEventListener('DOMContentLoaded', () => {
            console.log('🚀 DOM Content Loaded - Initializing Brand Analytics Dashboard');
            this.createDashboardToggle();
        });
        
        // Also try to initialize after a short delay
        setTimeout(() => {
            if (!document.getElementById('promotional-dashboard-toggle')) {
                console.log('🔄 Button not found, trying to create again...');
                this.createDashboardToggle();
            }
        }, 2000);
    }

    /**
     * Load promotional analytics
     */
    loadAnalytics() {
        console.log('🔄 Starting analytics loading process...');
        
        // Simple, direct loading without complex async logic
        if (window.CONFIG && window.CONFIG.settings.demoMode && window.CONFIG.settings.demoData) {
            console.log('🎭 Loading demo promotional analytics...');
            
            this.analytics = {
                combined: window.CONFIG.settings.demoData.combined,
                individual: window.CONFIG.settings.demoData.individual,
                brandValue: window.CONFIG.settings.demoData.brandValue,
                lastUpdated: new Date().toISOString()
            };
            
            console.log('✅ Analytics loaded successfully');
            this.updateDashboard();
            return;
        }
            
            if (!window.youtubeManager || !window.youtubeManager.config.channels) {
                console.warn('YouTube channels not configured for analytics');
                return;
            }

            const channelIds = Object.values(window.youtubeManager.config.channels).map(ch => ch.id);
            const analyticsEngine = new YouTubeAnalytics(window.youtubeManager.api);
            
            console.log('📊 Loading promotional analytics...');
            this.analytics = await analyticsEngine.getPromotionalAnalytics(channelIds);
            
            if (this.analytics) {
                this.updateDashboard();
                console.log('✅ Promotional analytics loaded successfully');
            }

        } catch (error) {
            console.error('Failed to load promotional analytics:', error);
            
            // Fall back to demo data
            if (window.CONFIG && window.CONFIG.settings.demoData) {
                console.log('⚠️ Analytics failed, using demo data');
                this.analytics = {
                    combined: window.CONFIG.settings.demoData.combined,
                    individual: window.CONFIG.settings.demoData.individual,
                    brandValue: window.CONFIG.settings.demoData.brandValue,
                    lastUpdated: new Date().toISOString()
                };
                this.updateDashboard();
            }
        }
    }

    /**
     * Create dashboard toggle button
     */
    createDashboardToggle() {
        console.log('🔴 Creating Brand Analytics button...');
        
        const toggleButton = document.createElement('button');
        toggleButton.id = 'promotional-dashboard-toggle';
        toggleButton.innerHTML = `
            <i class="fas fa-chart-line"></i>
            <span>Brand Analytics</span>
        `;
        toggleButton.className = 'promotional-toggle-btn';
        toggleButton.onclick = () => {
            console.log('🔴 Brand Analytics button clicked!');
            this.toggleDashboard();
        };

        // Add to navigation or create floating button
        const nav = document.querySelector('.nav-container');
        if (nav) {
            console.log('✅ Found navigation container, adding button to nav');
            nav.appendChild(toggleButton);
        } else {
            console.log('⚠️ Navigation not found, creating floating button');
            toggleButton.style.position = 'fixed';
            toggleButton.style.top = '20px';
            toggleButton.style.right = '20px';
            toggleButton.style.zIndex = '1000';
            document.body.appendChild(toggleButton);
        }

        console.log('✅ Brand Analytics button created and added to page');
        this.createDashboardModal();
    }

    /**
     * Create dashboard modal
     */
    createDashboardModal() {
        const modal = document.createElement('div');
        modal.id = 'promotional-dashboard-modal';
        modal.className = 'promotional-modal';
        modal.innerHTML = `
            <div class="promotional-modal-content">
                <div class="promotional-modal-header">
                    <h2><i class="fas fa-chart-line"></i> Brand Partnership Analytics</h2>
                    <button class="promotional-close-btn" onclick="window.promotionalDashboard.toggleDashboard()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="promotional-modal-body">
                    <div class="promotional-loading">
                        <div class="loading-spinner"></div>
                        <p>Loading promotional analytics...</p>
                    </div>
                    <div id="promotional-dashboard-content" style="display: none;">
                        <!-- Content will be populated by updateDashboard() -->
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        this.addDashboardStyles();
    }

    /**
     * Toggle dashboard visibility
     */
    toggleDashboard() {
        console.log('🔄 Toggling dashboard visibility...');
        
        let modal = document.getElementById('promotional-dashboard-modal');
        if (!modal) {
            console.log('📝 Modal not found, creating it...');
            this.createDashboardModal();
            modal = document.getElementById('promotional-dashboard-modal');
        }
        
        this.isVisible = !this.isVisible;
        
        if (this.isVisible) {
            console.log('🎯 Opening dashboard...');
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
            
            // Always load analytics when opening (refresh data)
            console.log('📊 Loading analytics data...');
            this.loadAnalytics();
        } else {
            console.log('🚪 Closing dashboard...');
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    }

    /**
     * Update dashboard with analytics data
     */
    updateDashboard() {
        console.log('📝 Updating dashboard with analytics...');
        console.log('Analytics available:', !!this.analytics);
        
        if (!this.analytics) {
            console.error('⚠️ No analytics data available!');
            return;
        }

        const content = document.getElementById('promotional-dashboard-content');
        const loading = document.querySelector('.promotional-loading');
        
        console.log('Content element found:', !!content);
        console.log('Loading element found:', !!loading);
        
        if (!content) {
            console.error('⚠️ Content container not found!');
            return;
        }

        if (loading) {
            loading.style.display = 'none';
        }
        
        content.style.display = 'block';
        
        console.log('🎨 Generating dashboard HTML...');
        const dashboardHTML = this.generateDashboardHTML();
        console.log('Generated HTML length:', dashboardHTML.length);
        
        content.innerHTML = dashboardHTML;
        console.log('✅ Dashboard updated successfully!');
    }

    /**
     * Generate comprehensive dashboard HTML
     */
    generateDashboardHTML() {
        console.log('🎨 Starting HTML generation...');
        
        if (!this.analytics) {
            console.error('⚠️ No analytics data in generateDashboardHTML');
            return '<div style="padding: 20px; text-align: center;"><h3>❌ No Data</h3><p>Analytics data not available</p></div>';
        }
        
        const { combined, brandValue, individual } = this.analytics;
        console.log('✅ Generating dashboard with data:', { combined: !!combined, brandValue: !!brandValue, individual: !!individual });
        
        return `
            <div style="display: grid; gap: 30px; padding: 20px; height: 100%; overflow-y: auto;">
                <!-- Brand Value Overview -->
                <div style="background: #f8f9fa; padding: 20px; border-radius: 15px;">
                    <h3 style="margin: 0 0 20px 0; color: #333; display: flex; align-items: center; gap: 10px;">
                        👑 Brand Partnership Value
                    </h3>
                    <div style="display: flex; align-items: center; gap: 30px; flex-wrap: wrap;">
                        <div style="
                            width: 120px;
                            height: 120px;
                            border-radius: 50%;
                            background: conic-gradient(#667eea 0deg ${brandValue.overallScore * 3.6}deg, #e9ecef ${brandValue.overallScore * 3.6}deg 360deg);
                            display: flex;
                            align-items: center;
                            justify-content: center;
                        ">
                            <div style="
                                width: 80px;
                                height: 80px;
                                background: white;
                                border-radius: 50%;
                                display: flex;
                                flex-direction: column;
                                align-items: center;
                                justify-content: center;
                            ">
                                <span style="font-size: 24px; font-weight: bold; color: #667eea;">${brandValue.overallScore}</span>
                                <span style="font-size: 12px; color: #666;">Score</span>
                            </div>
                        </div>
                        <div>
                            <h4 style="margin: 0 0 10px 0; color: #333;">${brandValue.tier}</h4>
                            <p style="margin: 0; color: #666;">Top-tier influencer with exceptional brand value and audience reach</p>
                        </div>
                    </div>
                </div>

                <!-- Network Overview -->
                <div style="background: #f8f9fa; padding: 20px; border-radius: 15px;">
                    <h3 style="margin: 0 0 20px 0; color: #333; display: flex; align-items: center; gap: 10px;">
                        🌐 Multi-Channel Network
                    </h3>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 20px;">
                        <div style="text-align: center; background: white; padding: 15px; border-radius: 10px;">
                            <div style="font-size: 24px; font-weight: bold; color: #667eea;">${combined.totalSubscribersFormatted}</div>
                            <div style="color: #666; font-size: 14px;">Total Subscribers</div>
                        </div>
                        <div style="text-align: center; background: white; padding: 15px; border-radius: 10px;">
                            <div style="font-size: 24px; font-weight: bold; color: #667eea;">${combined.totalViewsFormatted}</div>
                            <div style="color: #666; font-size: 14px;">Total Views</div>
                        </div>
                        <div style="text-align: center; background: white; padding: 15px; border-radius: 10px;">
                            <div style="font-size: 24px; font-weight: bold; color: #667eea;">${combined.totalVideos}</div>
                            <div style="color: #666; font-size: 14px;">Total Videos</div>
                        </div>
                        <div style="text-align: center; background: white; padding: 15px; border-radius: 10px;">
                            <div style="font-size: 24px; font-weight: bold; color: #667eea;">${combined.averageEngagementRate}</div>
                            <div style="color: #666; font-size: 14px;">Engagement Rate</div>
                        </div>
                    </div>
                    <div style="text-align: center;">
                        <span style="background: #28a745; color: white; padding: 8px 16px; border-radius: 20px; font-weight: bold; display: inline-block; margin-bottom: 10px;">
                            ${combined.overallInfluencerTier}
                        </span>
                        <div style="color: #666; font-size: 16px;">
                            Estimated Network Value: <strong>${combined.estimatedNetworkValue}</strong>
                        </div>
                    </div>
                </div>

                <!-- Channel Performance -->
                <div style="background: #f8f9fa; padding: 20px; border-radius: 15px;">
                    <h3 style="margin: 0 0 20px 0; color: #333; display: flex; align-items: center; gap: 10px;">
                        📺 Channel Performance
                    </h3>
                    ${individual.map(channel => `
                        <div style="background: white; padding: 20px; border-radius: 10px; margin-bottom: 15px;">
                            <h4 style="margin: 0 0 15px 0; color: #333; display: flex; align-items: center; justify-content: space-between;">
                                ${channel.title}
                                <span style="background: #28a745; color: white; padding: 4px 12px; border-radius: 15px; font-size: 12px;">
                                    ${channel.brandMetrics.tierLevel}
                                </span>
                            </h4>
                            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px; margin-bottom: 15px;">
                                <div style="padding: 10px; background: #f8f9fa; border-radius: 8px;">
                                    <div style="font-size: 12px; color: #666; margin-bottom: 4px;">Subscribers</div>
                                    <div style="font-weight: bold; color: #333;">${channel.statistics.subscriberCountFormatted}</div>
                                </div>
                                <div style="padding: 10px; background: #f8f9fa; border-radius: 8px;">
                                    <div style="font-size: 12px; color: #666; margin-bottom: 4px;">Avg Views/Video</div>
                                    <div style="font-weight: bold; color: #333;">${channel.engagement.averageViewsPerVideoFormatted}</div>
                                </div>
                                <div style="padding: 10px; background: #f8f9fa; border-radius: 8px;">
                                    <div style="font-size: 12px; color: #666; margin-bottom: 4px;">Engagement Rate</div>
                                    <div style="font-weight: bold; color: #333;">${channel.engagement.subscriberEngagementRate}</div>
                                </div>
                                <div style="padding: 10px; background: #f8f9fa; border-radius: 8px;">
                                    <div style="font-size: 12px; color: #666; margin-bottom: 4px;">Publishing Frequency</div>
                                    <div style="font-weight: bold; color: #333; font-size: 11px;">${channel.engagement.publishingFrequency}</div>
                                </div>
                            </div>
                            <div style="border-top: 1px solid #e9ecef; padding-top: 15px;">
                                <div style="font-size: 14px; font-weight: bold; color: #333; margin-bottom: 8px;">Sponsorship Rates:</div>
                                <div style="display: flex; gap: 20px; flex-wrap: wrap; font-size: 13px;">
                                    <span><strong>Sponsored Video:</strong> ${channel.brandMetrics.sponsorshipRates.sponsoredVideo}</span>
                                    <span><strong>Product Placement:</strong> ${channel.brandMetrics.sponsorshipRates.productPlacement}</span>
                                    <span><strong>Shoutout:</strong> ${channel.brandMetrics.sponsorshipRates.shoutout}</span>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <!-- Growth Recommendations -->
                <div style="background: #f8f9fa; padding: 20px; border-radius: 15px;">
                    <h3 style="margin: 0 0 20px 0; color: #333; display: flex; align-items: center; gap: 10px;">
                        💡 Growth Recommendations
                    </h3>
                    <div style="display: flex; flex-direction: column; gap: 15px;">
                        ${brandValue.recommendations.map(rec => `
                            <div style="display: flex; align-items: center; gap: 12px; background: white; padding: 15px; border-radius: 10px;">
                                <div style="color: #28a745; font-size: 18px; font-weight: bold;">✓</div>
                                <span style="color: #333;">${rec}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <!-- Export Options -->
                <div style="background: #f8f9fa; padding: 20px; border-radius: 15px;">
                    <h3 style="margin: 0 0 20px 0; color: #333; display: flex; align-items: center; gap: 10px;">
                        📊 Export Analytics
                    </h3>
                    <div style="display: flex; gap: 15px; flex-wrap: wrap;">
                        <button onclick="window.promotionalDashboard.exportToPDF()" style="
                            background: #dc3545;
                            color: white;
                            border: none;
                            padding: 12px 20px;
                            border-radius: 8px;
                            cursor: pointer;
                            font-weight: 600;
                            display: flex;
                            align-items: center;
                            gap: 8px;
                        ">
                            📄 Export PDF Report
                        </button>
                        <button onclick="window.promotionalDashboard.exportToJSON()" style="
                            background: #6c757d;
                            color: white;
                            border: none;
                            padding: 12px 20px;
                            border-radius: 8px;
                            cursor: pointer;
                            font-weight: 600;
                            display: flex;
                            align-items: center;
                            gap: 8px;
                        ">
                            💾 Download Data
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Generate individual channel card
     */
    generateChannelCard(channel) {
        return `
            <div class="channel-analytics-card">
                <div class="channel-header">
                    <h4>${channel.title}</h4>
                    <span class="channel-tier ${this.getTierClass(channel.brandMetrics.tierLevel)}">
                        ${channel.brandMetrics.tierLevel}
                    </span>
                </div>
                
                <div class="channel-stats">
                    <div class="stat-row">
                        <span class="stat-label">Subscribers:</span>
                        <span class="stat-value">${channel.statistics.subscriberCountFormatted}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Avg Views/Video:</span>
                        <span class="stat-value">${channel.engagement.averageViewsPerVideoFormatted}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Engagement Rate:</span>
                        <span class="stat-value">${channel.engagement.subscriberEngagementRate}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">Publishing:</span>
                        <span class="stat-value">${channel.engagement.publishingFrequency}</span>
                    </div>
                </div>

                <div class="channel-metrics">
                    <div class="metric-item">
                        <span class="metric-label">Channel Age:</span>
                        <span class="metric-value">${channel.growth.channelAgeYears} years</span>
                    </div>
                    <div class="metric-item">
                        <span class="metric-label">Maturity Level:</span>
                        <span class="metric-value">${channel.growth.maturityLevel}</span>
                    </div>
                    <div class="metric-item">
                        <span class="metric-label">Content Style:</span>
                        <span class="metric-value">${channel.content.contentStyle}</span>
                    </div>
                    <div class="metric-item">
                        <span class="metric-label">Audience Value:</span>
                        <span class="metric-value">${channel.brandMetrics.audienceValue}</span>
                    </div>
                </div>

                <div class="sponsorship-rates">
                    <h5>Estimated Sponsorship Rates:</h5>
                    <div class="rate-item">
                        <span>Sponsored Video:</span>
                        <span class="rate">${channel.brandMetrics.sponsorshipRates.sponsoredVideo}</span>
                    </div>
                    <div class="rate-item">
                        <span>Product Placement:</span>
                        <span class="rate">${channel.brandMetrics.sponsorshipRates.productPlacement}</span>
                    </div>
                    <div class="rate-item">
                        <span>Shoutout:</span>
                        <span class="rate">${channel.brandMetrics.sponsorshipRates.shoutout}</span>
                    </div>
                </div>

                ${channel.content.primaryCategories.length > 0 ? `
                    <div class="content-categories">
                        <h5>Primary Content Categories:</h5>
                        <div class="category-tags">
                            ${channel.content.primaryCategories.map(cat => 
                                `<span class="category-tag">${cat.category}</span>`
                            ).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
    }

    /**
     * Generate engagement insights
     */
    generateEngagementInsights(channels) {
        const topChannel = channels.reduce((top, channel) => 
            parseFloat(channel.engagement.subscriberEngagementRate) > 
            parseFloat(top.engagement.subscriberEngagementRate) ? channel : top
        );

        const totalVideos = channels.reduce((sum, channel) => sum + channel.statistics.videoCount, 0);
        const avgConsistency = channels.reduce((sum, channel) => 
            sum + (channel.recentPerformance?.consistency || 85), 0) / channels.length;

        return `
            <div class="insights-grid">
                <div class="insight-card">
                    <div class="insight-icon"><i class="fas fa-trophy"></i></div>
                    <div class="insight-content">
                        <h4>Top Performing Channel</h4>
                        <p><strong>${topChannel.title}</strong> leads with ${topChannel.engagement.subscriberEngagementRate} engagement rate</p>
                    </div>
                </div>
                
                <div class="insight-card">
                    <div class="insight-icon"><i class="fas fa-clock"></i></div>
                    <div class="insight-content">
                        <h4>Content Consistency</h4>
                        <p>Averaging <strong>${Math.round(avgConsistency)}%</strong> consistency score across all channels</p>
                    </div>
                </div>
                
                <div class="insight-card">
                    <div class="insight-icon"><i class="fas fa-video"></i></div>
                    <div class="insight-content">
                        <h4>Content Library</h4>
                        <p><strong>${totalVideos} total videos</strong> showcasing diverse content creation</p>
                    </div>
                </div>
                
                <div class="insight-card">
                    <div class="insight-icon"><i class="fas fa-users"></i></div>
                    <div class="insight-content">
                        <h4>Multi-Channel Strategy</h4>
                        <p>Reaching diverse audiences across <strong>${channels.length} specialized channels</strong></p>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Generate partnership opportunities
     */
    generatePartnershipOpportunities(channels) {
        const opportunities = [];
        
        channels.forEach(channel => {
            if (channel.content.primaryCategories.length > 0) {
                channel.content.primaryCategories.forEach(category => {
                    if (!opportunities.find(opp => opp.category === category.category)) {
                        opportunities.push({
                            category: category.category,
                            channel: channel.title,
                            tier: channel.brandMetrics.tierLevel,
                            subscribers: channel.statistics.subscriberCountFormatted,
                            suggestions: this.getBrandSuggestions(category.category)
                        });
                    }
                });
            }
        });

        return `
            <div class="opportunities-grid">
                ${opportunities.map(opp => `
                    <div class="opportunity-card">
                        <div class="opportunity-header">
                            <h4>${opp.category}</h4>
                            <span class="channel-tag">${opp.channel}</span>
                        </div>
                        <div class="opportunity-details">
                            <p><strong>Audience:</strong> ${opp.subscribers} subscribers</p>
                            <p><strong>Tier:</strong> ${opp.tier}</p>
                        </div>
                        <div class="brand-suggestions">
                            <h5>Suitable Brand Types:</h5>
                            <div class="suggestion-tags">
                                ${opp.suggestions.map(suggestion => 
                                    `<span class="suggestion-tag">${suggestion}</span>`
                                ).join('')}
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    // Helper methods for UI generation
    getTierDescription(tier) {
        const descriptions = {
            'Premium Brand Partner': 'Top-tier influencer with exceptional brand value and audience reach',
            'Established Influencer': 'Well-established creator with strong engagement and consistent performance',
            'Growing Creator': 'Rising talent with good engagement and growth potential',
            'Emerging Talent': 'Promising creator with developing audience and improving metrics',
            'Developing Creator': 'Early-stage creator building audience and refining content strategy'
        };
        return descriptions[tier] || 'Content creator with unique audience and engagement';
    }

    getTierClass(tier) {
        const classMap = {
            'Mega Influencer': 'tier-mega',
            'Macro Influencer': 'tier-macro',
            'Mid-Tier Influencer': 'tier-mid',
            'Micro Influencer': 'tier-micro',
            'Nano Influencer': 'tier-nano',
            'Premium Brand Partner': 'tier-premium',
            'Established Influencer': 'tier-established',
            'Growing Creator': 'tier-growing',
            'Emerging Talent': 'tier-emerging',
            'Developing Creator': 'tier-developing'
        };
        return classMap[tier] || 'tier-default';
    }

    getBrandSuggestions(category) {
        const suggestions = {
            'Beauty & Makeup': ['Cosmetics Brands', 'Skincare Companies', 'Beauty Tools', 'Fashion Brands'],
            'Lifestyle': ['Home Decor', 'Wellness Brands', 'Subscription Services', 'Travel Companies'],
            'Fashion': ['Clothing Brands', 'Accessories', 'Footwear', 'Jewelry'],
            'Food & Cooking': ['Kitchen Equipment', 'Food Brands', 'Restaurants', 'Meal Services'],
            'Travel': ['Airlines', 'Hotels', 'Travel Gear', 'Tourism Boards'],
            'Entertainment': ['Gaming Brands', 'Tech Products', 'Streaming Services', 'Event Companies'],
            'Education': ['Online Courses', 'Educational Tools', 'Books', 'Software'],
            'Health & Fitness': ['Fitness Equipment', 'Supplements', 'Sportswear', 'Health Apps']
        };
        return suggestions[category] || ['General Consumer Brands', 'Tech Products', 'Lifestyle Brands'];
    }

    // Export functionality
    exportToPDF() {
        // Implementation would require a PDF library
        alert('PDF export functionality would be implemented with a PDF library like jsPDF');
    }

    exportToJSON() {
        if (!this.analytics) {
            alert('No analytics data available to export');
            return;
        }

        const dataStr = JSON.stringify(this.analytics, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `promotional-analytics-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
    }

    generateShareableLink() {
        alert('Shareable report functionality would generate a secure link to view analytics');
    }

    /**
     * Add dashboard-specific styles
     */
    addDashboardStyles() {
        if (document.getElementById('promotional-dashboard-styles')) return;

        const styles = document.createElement('style');
        styles.id = 'promotional-dashboard-styles';
        styles.textContent = `
            .promotional-toggle-btn {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                border: none;
                padding: 12px 20px;
                border-radius: 25px;
                cursor: pointer;
                font-weight: 600;
                display: flex;
                align-items: center;
                gap: 8px;
                box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
                transition: all 0.3s ease;
            }
            
            .promotional-toggle-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
            }
            
            .promotional-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100vw;
                height: 100vh;
                background: rgba(0, 0, 0, 0.8);
                backdrop-filter: blur(10px);
                z-index: 10000;
                display: none;
                align-items: center;
                justify-content: center;
                padding: 20px;
            }
            
            .promotional-modal-content {
                background: white;
                border-radius: 20px;
                width: 95%;
                max-width: 1400px;
                height: 90vh;
                display: flex;
                flex-direction: column;
                box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
                overflow: hidden;
            }
            
            .promotional-modal-header {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 20px 30px;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            
            .promotional-modal-header h2 {
                margin: 0;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .promotional-close-btn {
                background: rgba(255, 255, 255, 0.2);
                border: none;
                color: white;
                width: 40px;
                height: 40px;
                border-radius: 50%;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: background 0.3s ease;
            }
            
            .promotional-close-btn:hover {
                background: rgba(255, 255, 255, 0.3);
            }
            
            .promotional-modal-body {
                flex: 1;
                overflow-y: auto;
                padding: 0;
            }
            
            .promotional-loading {
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                height: 300px;
                gap: 20px;
            }
            
            .loading-spinner {
                width: 40px;
                height: 40px;
                border: 3px solid #f3f3f3;
                border-top: 3px solid #667eea;
                border-radius: 50%;
                animation: spin 1s linear infinite;
            }
            
            #promotional-dashboard-content {
                padding: 30px;
            }
            
            .analytics-section {
                background: white;
                border-radius: 15px;
                padding: 25px;
                margin-bottom: 25px;
                box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
                border: 1px solid #f0f0f0;
            }
            
            .analytics-section h3 {
                margin: 0 0 20px 0;
                color: #333;
                font-size: 20px;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .brand-value-card {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                border-radius: 15px;
                padding: 30px;
                color: white;
            }
            
            .brand-score {
                display: flex;
                align-items: center;
                gap: 30px;
            }
            
            .score-circle {
                width: 120px;
                height: 120px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.2);
                border: 3px solid rgba(255, 255, 255, 0.3);
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
            }
            
            .score-number {
                font-size: 36px;
                font-weight: bold;
            }
            
            .score-label {
                font-size: 12px;
                opacity: 0.8;
            }
            
            .score-details h4 {
                font-size: 28px;
                margin: 0 0 10px 0;
            }
            
            .tier-description {
                opacity: 0.9;
                line-height: 1.5;
            }
            
            .network-stats-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 20px;
                margin-bottom: 20px;
            }
            
            .network-stat {
                background: #f8f9fa;
                padding: 20px;
                border-radius: 12px;
                display: flex;
                align-items: center;
                gap: 15px;
            }
            
            .stat-icon {
                width: 50px;
                height: 50px;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                border-radius: 12px;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-size: 20px;
            }
            
            .stat-content h4 {
                margin: 0;
                font-size: 24px;
                color: #333;
            }
            
            .stat-content p {
                margin: 5px 0 0 0;
                color: #666;
                font-size: 14px;
            }
            
            .influencer-tier-badge {
                display: flex;
                align-items: center;
                justify-content: space-between;
                background: #f8f9fa;
                padding: 15px 20px;
                border-radius: 10px;
                flex-wrap: wrap;
                gap: 15px;
            }
            
            .tier-badge {
                padding: 8px 15px;
                border-radius: 20px;
                font-weight: 600;
                font-size: 14px;
                color: white;
            }
            
            .tier-mega { background: #ff6b35; }
            .tier-macro { background: #f7931e; }
            .tier-mid { background: #ffd23f; color: #333; }
            .tier-micro { background: #06d6a0; }
            .tier-nano { background: #4361ee; }
            .tier-premium { background: #d4a574; }
            .tier-established { background: #06d6a0; }
            .tier-growing { background: #4361ee; }
            .tier-emerging { background: #f7931e; }
            .tier-developing { background: #6c757d; }
            
            .channels-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
                gap: 25px;
            }
            
            .channel-analytics-card {
                background: #f8f9fa;
                border-radius: 15px;
                padding: 25px;
                border: 1px solid #e9ecef;
            }
            
            .channel-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
                flex-wrap: wrap;
                gap: 10px;
            }
            
            .channel-header h4 {
                margin: 0;
                color: #333;
            }
            
            .channel-tier {
                font-size: 12px;
            }
            
            .stat-row {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 8px 0;
                border-bottom: 1px solid #eee;
            }
            
            .stat-row:last-child {
                border-bottom: none;
            }
            
            .stat-label {
                color: #666;
                font-size: 14px;
            }
            
            .stat-value {
                font-weight: 600;
                color: #333;
            }
            
            .channel-metrics {
                margin: 20px 0;
            }
            
            .metric-item {
                display: flex;
                justify-content: space-between;
                padding: 6px 0;
                font-size: 14px;
            }
            
            .metric-label {
                color: #666;
            }
            
            .metric-value {
                font-weight: 500;
                color: #333;
            }
            
            .sponsorship-rates {
                background: white;
                padding: 15px;
                border-radius: 10px;
                margin: 15px 0;
            }
            
            .sponsorship-rates h5 {
                margin: 0 0 10px 0;
                color: #333;
                font-size: 14px;
            }
            
            .rate-item {
                display: flex;
                justify-content: space-between;
                padding: 4px 0;
                font-size: 13px;
            }
            
            .rate {
                font-weight: 600;
                color: #28a745;
            }
            
            .content-categories h5 {
                margin: 15px 0 10px 0;
                color: #333;
                font-size: 14px;
            }
            
            .category-tags {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
            }
            
            .category-tag {
                background: #667eea;
                color: white;
                padding: 4px 10px;
                border-radius: 15px;
                font-size: 12px;
            }
            
            .insights-grid, .opportunities-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                gap: 20px;
            }
            
            .insight-card, .opportunity-card {
                background: #f8f9fa;
                padding: 20px;
                border-radius: 12px;
                display: flex;
                align-items: flex-start;
                gap: 15px;
            }
            
            .insight-icon {
                width: 45px;
                height: 45px;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                border-radius: 10px;
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                flex-shrink: 0;
            }
            
            .insight-content h4 {
                margin: 0 0 8px 0;
                color: #333;
                font-size: 16px;
            }
            
            .insight-content p {
                margin: 0;
                color: #666;
                font-size: 14px;
                line-height: 1.4;
            }
            
            .opportunity-card {
                flex-direction: column;
                align-items: stretch;
                gap: 15px;
            }
            
            .opportunity-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-wrap: wrap;
                gap: 10px;
            }
            
            .opportunity-header h4 {
                margin: 0;
                color: #333;
            }
            
            .channel-tag {
                background: #6c757d;
                color: white;
                padding: 4px 10px;
                border-radius: 12px;
                font-size: 12px;
            }
            
            .opportunity-details p {
                margin: 4px 0;
                font-size: 14px;
                color: #666;
            }
            
            .brand-suggestions h5 {
                margin: 10px 0 8px 0;
                color: #333;
                font-size: 14px;
            }
            
            .suggestion-tags {
                display: flex;
                flex-wrap: wrap;
                gap: 6px;
            }
            
            .suggestion-tag {
                background: #28a745;
                color: white;
                padding: 3px 8px;
                border-radius: 10px;
                font-size: 11px;
            }
            
            .recommendations-list {
                display: flex;
                flex-direction: column;
                gap: 15px;
            }
            
            .recommendation-item {
                display: flex;
                align-items: center;
                gap: 12px;
                background: #f8f9fa;
                padding: 15px;
                border-radius: 10px;
            }
            
            .recommendation-item i {
                color: #28a745;
                font-size: 18px;
            }
            
            .export-buttons {
                display: flex;
                gap: 15px;
                flex-wrap: wrap;
            }
            
            .export-btn {
                padding: 12px 20px;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 600;
                display: flex;
                align-items: center;
                gap: 8px;
                transition: all 0.3s ease;
            }
            
            .pdf-btn {
                background: #dc3545;
                color: white;
            }
            
            .json-btn {
                background: #6c757d;
                color: white;
            }
            
            .share-btn {
                background: #0d6efd;
                color: white;
            }
            
            .export-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            }
            
            @media (max-width: 768px) {
                .promotional-modal-content {
                    width: 98%;
                    height: 95vh;
                }
                
                #promotional-dashboard-content {
                    padding: 15px;
                }
                
                .channels-grid {
                    grid-template-columns: 1fr;
                }
                
                .network-stats-grid {
                    grid-template-columns: 1fr;
                }
                
                .brand-score {
                    flex-direction: column;
                    text-align: center;
                    gap: 20px;
                }
                
                .influencer-tier-badge {
                    flex-direction: column;
                    align-items: center;
                    text-align: center;
                }
            }
        `;
        
        document.head.appendChild(styles);
    }
}

// Initialize dashboard
console.log('🎨 Promotional Dashboard Script Loaded');
window.promotionalDashboard = new PromotionalDashboard();
console.log('✅ Promotional Dashboard Instance Created:', window.promotionalDashboard);
