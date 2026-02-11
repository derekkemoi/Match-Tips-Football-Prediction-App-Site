'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  TrendingUp,
  BarChart3,
  Users,
  Trophy,
  ArrowRight,
  CheckCircle,
} from 'lucide-react'

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg text-foreground">Match Tips</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-muted-foreground hover:text-foreground transition">
              Features
            </a>
            <a href="#predictions" className="text-muted-foreground hover:text-foreground transition">
              Predictions
            </a>
            <a href="#stats" className="text-muted-foreground hover:text-foreground transition">
              Statistics
            </a>
          </div>
          <Button>Sign In</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl font-bold text-foreground text-balance">
              Football Predictions <span className="text-primary">You Can Trust</span>
            </h1>
            <p className="text-xl text-muted-foreground text-balance">
              Leverage AI-powered analysis to predict match outcomes with accuracy. Make informed decisions on every game.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg">
              Get Started Free <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg bg-transparent">
              View Live Predictions
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">98.5%</div>
              <p className="text-sm text-muted-foreground">Accuracy Rate</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">50K+</div>
              <p className="text-sm text-muted-foreground">Active Users</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">10M+</div>
              <p className="text-sm text-muted-foreground">Predictions Made</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold text-foreground">Why Choose Match Tips?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our advanced algorithms analyze thousands of data points to deliver precise predictions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: BarChart3,
                title: 'Advanced Analytics',
                description: 'Real-time data processing with machine learning models trained on millions of matches.',
              },
              {
                icon: Trophy,
                title: 'Expert Insights',
                description: 'Combine AI analysis with expert football knowledge for unmatched accuracy.',
              },
              {
                icon: Users,
                title: 'Community Driven',
                description: 'Join thousands of users making informed predictions every day.',
              },
              {
                icon: TrendingUp,
                title: 'Live Updates',
                description: 'Get real-time predictions and updates throughout the match day.',
              },
            ].map((feature, idx) => {
              const Icon = feature.icon
              return (
                <Card
                  key={idx}
                  className="p-8 border border-border hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Predictions Section */}
      <section id="predictions" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold text-foreground">Today's Top Predictions</h2>
            <p className="text-xl text-muted-foreground">
              Curated selections from today's matches across major leagues
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                league: 'Premier League',
                match: 'Manchester City vs Liverpool',
                prediction: 'City Win (1.45)',
                confidence: 92,
              },
              {
                league: 'La Liga',
                match: 'Barcelona vs Real Madrid',
                prediction: 'Draw (3.20)',
                confidence: 85,
              },
              {
                league: 'Serie A',
                match: 'Juventus vs Inter Milan',
                prediction: 'Over 2.5 Goals (1.80)',
                confidence: 88,
              },
              {
                league: 'Bundesliga',
                match: 'Bayern Munich vs Dortmund',
                prediction: 'Bayern Win (1.52)',
                confidence: 90,
              },
            ].map((pred, idx) => (
              <Card
                key={idx}
                className="p-6 border border-border/50 hover:border-accent transition-all group cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-sm font-semibold text-primary mb-1">{pred.league}</p>
                    <p className="text-lg font-bold text-foreground">{pred.match}</p>
                  </div>
                  <div className="text-right">
                    <div className="inline-block px-3 py-1 bg-accent/20 rounded-full">
                      <p className="text-sm font-semibold text-accent-foreground">{pred.confidence}%</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="w-full bg-muted rounded-full h-1">
                    <div
                      className="bg-gradient-to-r from-primary to-accent h-1 rounded-full"
                      style={{ width: `${pred.confidence}%` }}
                    />
                  </div>
                  <p className="text-foreground font-semibold">{pred.prediction}</p>
                  <Button variant="ghost" className="w-full mt-4 group-hover:bg-primary/10">
                    View Details <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold">500K+</div>
              <p className="opacity-90">Daily Active Users</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold">98.5%</div>
              <p className="opacity-90">Prediction Accuracy</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold">50+</div>
              <p className="opacity-90">Leagues Covered</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold">$2M+</div>
              <p className="opacity-90">Winnings Predicted</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold text-foreground">Simple, Transparent Pricing</h2>
            <p className="text-xl text-muted-foreground">
              Choose the plan that works best for you
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Starter',
                price: 'Free',
                features: ['5 predictions/day', 'Basic analytics', 'Community access'],
              },
              {
                name: 'Pro',
                price: '$9.99',
                period: '/month',
                features: [
                  'Unlimited predictions',
                  'Advanced analytics',
                  'Email alerts',
                  'Mobile app access',
                ],
                highlight: true,
              },
              {
                name: 'Elite',
                price: '$29.99',
                period: '/month',
                features: [
                  'Everything in Pro',
                  'Priority support',
                  'Custom watchlists',
                  'API access',
                  'VIP insights',
                ],
              },
            ].map((plan, idx) => (
              <Card
                key={idx}
                className={`p-8 border transition-all ${
                  plan.highlight
                    ? 'border-accent shadow-lg shadow-accent/20 relative'
                    : 'border-border'
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-accent text-accent-foreground px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-foreground">{plan.name}</h3>
                  <div className="mt-2">
                    <span className="text-4xl font-bold text-primary">{plan.price}</span>
                    {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-foreground">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className="w-full"
                  variant={plan.highlight ? 'default' : 'outline'}
                >
                  Get Started
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary to-primary/80">
        <div className="max-w-4xl mx-auto text-center text-primary-foreground space-y-6">
          <h2 className="text-4xl font-bold">Ready to Win Big?</h2>
          <p className="text-xl opacity-90">
            Join thousands of users making smarter predictions every day
          </p>
          <Button size="lg" variant="secondary" className="mt-8">
            Start Your Free Trial Today
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-foreground">Match Tips</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Accurate football predictions powered by AI
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition">Pricing</a></li>
                <li><a href="#" className="hover:text-foreground transition">API</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">About</a></li>
                <li><a href="#" className="hover:text-foreground transition">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 Match Tips. All rights reserved. Powered by AI.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
