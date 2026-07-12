import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';
import { useReducedMotion } from 'framer-motion';
import { stats } from '../data/stats';

export default function MetricsBar() {
  const reduceMotion = useReducedMotion();
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5,
  });

  const metrics = [
    { num: stats.systemsBuilt, suffix: '+', label: 'AI Products', sublabel: 'Shipped' },
    { num: stats.yearsBuilding, suffix: '+', label: 'Years', sublabel: 'Building AI' },
    { num: stats.teamSize, suffix: '', label: 'Team Size', sublabel: 'Engineers' },
    { num: stats.enterpriseClients, suffix: '', label: 'Enterprise', sublabel: 'Clients' },
    { num: stats.cameraFeeds, suffix: '', label: 'Camera', sublabel: 'Feeds at 30FPS' },
    { num: stats.docsInRag / 1000, suffix: 'K+', label: 'Documents', sublabel: 'in production RAG' },
  ];

  return (
    <section className="w-full py-12 horizon-y bg-bg-elevated/50 backdrop-blur-md relative z-20">
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        <div
          ref={ref}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-0 divide-y lg:divide-y-0 lg:divide-x divide-border-subtle"
        >
          {metrics.map((metric, i) => (
            <div key={i} className="flex flex-col items-center justify-center text-center pt-8 lg:pt-0 first:pt-0">
              <span className="block h-[2px] w-5 bg-accent mb-3" aria-hidden />
              <div className="font-display text-4xl md:text-5xl font-bold text-accent mb-2 [font-variant-numeric:tabular-nums]">
                {reduceMotion ? (
                  metric.num
                ) : inView ? (
                  <CountUp end={metric.num} duration={2.5} useEasing />
                ) : (
                  '0'
                )}
                {metric.suffix}
              </div>
              <div className="font-sans text-[0.8125rem] text-text-caption uppercase tracking-wider">
                <span className="block">{metric.label}</span>
                <span className="block">{metric.sublabel}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
