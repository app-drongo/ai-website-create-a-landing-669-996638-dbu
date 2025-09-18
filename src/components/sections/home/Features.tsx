'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useRouter } from 'next/navigation';
import {
  Database,
  Shield,
  Workflow,
  Globe,
  BarChart3,
  Settings,
  Zap,
  Users,
  CheckCircle,
} from 'lucide-react';

export default function Features() {
  const router = useRouter();

  // ACTION_PLACEHOLDER_START
  const handlePrimaryAction = () => {
    router.push('/');
  };
  const handleSecondaryAction = () => {
    router.push('/');
  };
  // ACTION_PLACEHOLDER_END

  const features = [
    {
      icon: Database,
      title: 'SAP S/4HANA Integration',
      description:
        'Seamless integration with SAP S/4HANA Cloud and on-premise systems with 99.9% uptime guarantee.',
      badge: 'Core ERP',
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description:
        'SOC 2 Type II certified with end-to-end encryption and SAP security best practices implementation.',
      badge: 'Security',
    },
    {
      icon: Workflow,
      title: 'Process Automation',
      description:
        'Automate procurement, finance, and HR workflows with intelligent business process optimization.',
      badge: 'Automation',
    },
    {
      icon: Globe,
      title: 'Multi-System Connectivity',
      description:
        'Connect SAP with Salesforce, Microsoft 365, Oracle, and 200+ enterprise applications.',
      badge: 'Integration',
    },
    {
      icon: BarChart3,
      title: 'Real-Time Analytics',
      description:
        'SAP Analytics Cloud integration with live dashboards and predictive business intelligence.',
      badge: 'Analytics',
    },
    {
      icon: Settings,
      title: 'Custom Module Development',
      description:
        'Bespoke SAP modules and extensions tailored to your industry-specific requirements.',
      badge: 'Development',
    },
    {
      icon: Zap,
      title: 'Rapid Deployment',
      description:
        'Go-live in 8-12 weeks with our proven SAP implementation methodology and pre-built templates.',
      badge: 'Implementation',
    },
    {
      icon: Users,
      title: 'Expert SAP Consultants',
      description:
        'Certified SAP architects and functional consultants with 15+ years enterprise experience.',
      badge: 'Expertise',
    },
    {
      icon: CheckCircle,
      title: 'Compliance Management',
      description:
        'Built-in SOX, GDPR, and industry compliance frameworks with automated audit trails.',
      badge: 'Compliance',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-primary/30">
            SAP Integration Capabilities
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Complete SAP ERP
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Integration Platform
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Transform your business operations with our comprehensive SAP integration services. From
            S/4HANA migration to custom module development, we deliver enterprise-grade solutions.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge
                      variant="secondary"
                      className="text-xs bg-primary/10 text-primary border-primary/20"
                    >
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">Ready to modernize your SAP infrastructure?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handlePrimaryAction}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
            >
              Schedule SAP Assessment
            </button>
            <button
              onClick={handleSecondaryAction}
              className="px-8 py-3 border border-primary/30 rounded-lg font-medium hover:bg-primary/5 transition-colors text-primary"
            >
              View Integration Portfolio
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
